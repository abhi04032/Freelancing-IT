import { describe, it, beforeEach, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { Router } from 'express';
import { createApp } from '../src/app.js';
import { createAdminRoutes } from '../src/routes/adminRoutes.js';
import { createAdminController } from '../src/controllers/adminController.js';
import { createCandidateController } from '../src/controllers/candidateController.js';
import { createInquiryController } from '../src/controllers/inquiryController.js';
import { getDashboardStats } from '../src/services/statsService.js';
import {
  deletePrivateResume,
  generateSignedResumeUrl,
} from '../src/services/storageService.js';
import { login } from '../src/controllers/authController.js';
import { validateProductionEnv } from '../src/config/env.js';
import { requireAdmin } from '../src/middleware/authMiddleware.js';
import { validateBody } from '../src/middleware/validateRequest.js';
import { loginSchema } from '../src/validators/authValidator.js';
import Admin from '../src/models/Admin.js';

const startServer = (app) =>
  new Promise((resolve) => {
    const server = app.listen(0, () => resolve(server));
  });

const stopServer = (server) =>
  new Promise((resolve) => {
    server.close(resolve);
  });

/**
 * Lightweight in-memory Mongoose-compatible query/model harness for deterministic tests.
 */
const createInMemoryModel = (initialDocs = []) => {
  const store = initialDocs.map((d) => ({ ...d }));

  const matchesFilter = (doc, filter) => {
    for (const [key, val] of Object.entries(filter)) {
      if (key === '$or') {
        const anyMatch = val.some((clause) => matchesFilter(doc, clause));
        if (!anyMatch) return false;
        continue;
      }
      if (val instanceof RegExp) {
        const fieldVal = doc[key];
        if (Array.isArray(fieldVal)) {
          if (!fieldVal.some((item) => val.test(String(item)))) return false;
        } else if (!val.test(String(fieldVal || ''))) {
          return false;
        }
        continue;
      }
      if (val && typeof val === 'object' && !Array.isArray(val)) {
        if ('$ne' in val && doc[key] === val.$ne) return false;
        if ('$lt' in val) {
          if (!doc[key] || new Date(doc[key]) >= new Date(val.$lt)) return false;
        }
        continue;
      }
      if (doc[key] !== val) return false;
    }
    return true;
  };

  const applyProjection = (doc, projection) => {
    const copy = structuredClone(doc);
    if (projection === '-resume.publicId' && copy.resume) {
      delete copy.resume.publicId;
    }
    return copy;
  };

  const wrapDoc = (raw) => ({
    ...raw,
    toObject() {
      return structuredClone(raw);
    },
    async save() {
      const idx = store.findIndex((d) => d._id === raw._id);
      const updated = {
        ...raw,
        statusHistory: this.statusHistory,
        internalNotes: this.internalNotes,
        status: this.status,
        nextFollowUpAt: this.nextFollowUpAt,
        followUpNote: this.followUpNote,
        updatedAt: new Date(),
      };
      if (idx !== -1) store[idx] = updated;
      Object.assign(raw, updated);
      return this;
    },
  });

  return {
    store,
    find(filter = {}, projection = null) {
      let rows = store.filter((d) => matchesFilter(d, filter));
      let sortSpec = { createdAt: -1 };
      let skipVal = 0;
      let limitVal = rows.length || 100;
      let selectedProj = projection;

      const chain = {
        sort(s) {
          sortSpec = s || { createdAt: -1 };
          return chain;
        },
        skip(n) {
          skipVal = n;
          return chain;
        },
        limit(n) {
          limitVal = n;
          return chain;
        },
        select(p) {
          selectedProj = p;
          return chain;
        },
        lean: async () => {
          const sorted = [...rows].sort((a, b) => {
            if (sortSpec.createdAt === 1) {
              return new Date(a.createdAt) - new Date(b.createdAt);
            }
            if (sortSpec.nextFollowUpAt === 1) {
              const aTime = a.nextFollowUpAt ? new Date(a.nextFollowUpAt).getTime() : Infinity;
              const bTime = b.nextFollowUpAt ? new Date(b.nextFollowUpAt).getTime() : Infinity;
              if (aTime !== bTime) return aTime - bTime;
            }
            return new Date(b.createdAt) - new Date(a.createdAt);
          });
          return sorted
            .slice(skipVal, skipVal + limitVal)
            .map((d) => applyProjection(d, selectedProj));
        },
      };
      return chain;
    },
    async countDocuments(filter = {}) {
      return store.filter((d) => matchesFilter(d, filter)).length;
    },
    async aggregate(pipeline) {
      const groupStage = pipeline.find((s) => s.$group);
      if (!groupStage) return [];
      const counts = new Map();
      for (const doc of store) {
        const key = doc.status;
        counts.set(key, (counts.get(key) || 0) + 1);
      }
      return Array.from(counts.entries()).map(([_id, count]) => ({ _id, count }));
    },
    findById(id) {
      const found = store.find((d) => d._id === id);
      const obj = {
        select(proj) {
          return {
            lean: async () => (found ? applyProjection(found, proj) : null),
          };
        },
        lean: async () => (found ? structuredClone(found) : null),
        then(resolve, reject) {
          return Promise.resolve(found ? wrapDoc(found) : null).then(resolve, reject);
        },
      };
      return obj;
    },
    async deleteOne({ _id }) {
      const idx = store.findIndex((d) => d._id === _id);
      if (idx === -1) return { deletedCount: 0 };
      store.splice(idx, 1);
      return { deletedCount: 1 };
    },
  };
};

describe('Phase 2 Admin Dashboard & Management APIs', () => {
  const originalEnv = { ...process.env };
  const adminId = '6749a0b1c2d3e4f5a6b7c8d1';
  const cand1Id = '6749a0b1c2d3e4f5a6b7c8e1';
  const cand2Id = '6749a0b1c2d3e4f5a6b7c8e2';
  const inq1Id = '6749a0b1c2d3e4f5a6b7c8f1';
  const inq2Id = '6749a0b1c2d3e4f5a6b7c8f2';
  const missingId = '6749a0b1c2d3e4f5a6b7c999';

  beforeEach(() => {
    process.env.NODE_ENV = 'test';
    process.env.JWT_SECRET = 'phase2-super-secure-jwt-test-secret-key-32-plus';
  });

  afterEach(() => {
    process.env = { ...originalEnv };
  });

  const setupTestHarness = async ({ failCloudinaryDelete = false } = {}) => {
    const password = 'AdminPhase2Password#2026';
    const passwordHash = await bcrypt.hash(password, 10);
    const adminDoc = {
      _id: adminId,
      name: 'Lead Operator',
      email: 'lead@independentit.test',
      passwordHash,
      role: 'super_admin',
      isActive: true,
      async save() {
        return this;
      },
    };

    const origFindOne = Admin.findOne;
    const origFindById = Admin.findById;
    Admin.findOne = ({ email }) => ({
      select: async () => (email === adminDoc.email ? adminDoc : null),
    });
    Admin.findById = (id) => ({
      select: async () => (id === adminDoc._id ? adminDoc : null),
    });

    const pastDate = new Date(Date.now() - 24 * 60 * 60 * 1000);
    const CandidateModel = createInMemoryModel([
      {
        _id: cand1Id,
        fullName: 'Alice Rivera',
        email: 'alice@example.com',
        phone: '5125550101',
        currentLocation: 'Austin, TX',
        primaryTechnology: 'AWS / DevOps',
        secondarySkills: ['Terraform', 'Kubernetes'],
        totalExperience: '7 years',
        employmentStatus: 'Actively Looking',
        consentToReview: true,
        consentToShare: true,
        status: 'Under Review',
        statusHistory: [{ status: 'New', changedBy: null, changedAt: pastDate }],
        internalNotes: [],
        nextFollowUpAt: pastDate,
        followUpNote: 'Overdue check-in',
        resume: {
          publicId: 'independent-it-career-support/resumes/secret-uuid-1_alice.pdf',
          resourceType: 'raw',
          deliveryType: 'authenticated',
          originalFilename: 'alice_resume.pdf',
          mimeType: 'application/pdf',
          fileSizeBytes: 204800,
          storageProvider: 'cloudinary',
          uploadedAt: pastDate,
        },
        createdAt: new Date('2026-11-20T10:00:00Z'),
      },
      {
        _id: cand2Id,
        fullName: 'Brian Chen',
        email: 'brian@example.com',
        phone: '2065550199',
        currentLocation: 'Seattle, WA',
        primaryTechnology: '.NET / C#',
        secondarySkills: ['Azure', 'SQL'],
        totalExperience: '5 years',
        employmentStatus: 'Currently Employed',
        consentToReview: true,
        consentToShare: false,
        status: 'Assistance in Progress',
        statusHistory: [{ status: 'New', changedBy: null, changedAt: pastDate }],
        internalNotes: [],
        nextFollowUpAt: null,
        followUpNote: '',
        resume: {
          publicId: 'independent-it-career-support/resumes/secret-uuid-2_brian.docx',
          resourceType: 'raw',
          deliveryType: 'authenticated',
          originalFilename: 'brian_cv.docx',
          mimeType:
            'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
          fileSizeBytes: 150000,
          storageProvider: 'cloudinary',
          uploadedAt: pastDate,
        },
        createdAt: new Date('2026-11-25T10:00:00Z'),
      },
    ]);

    const InquiryModel = createInMemoryModel([
      {
        _id: inq1Id,
        fullName: 'Sam Patel',
        email: 'sam@example.com',
        phone: '3125550111',
        experience: '6-10 Years',
        serviceRequired: 'Resume Enhancement & Optimization',
        message: 'Need ATS optimization for cloud engineering roles.',
        status: 'New',
        statusHistory: [{ status: 'New', changedBy: null, changedAt: pastDate }],
        internalNotes: [],
        nextFollowUpAt: null,
        followUpNote: '',
        createdAt: new Date('2026-11-26T10:00:00Z'),
      },
      {
        _id: inq2Id,
        fullName: 'Dana Kim',
        email: 'dana@example.com',
        phone: '4155550188',
        experience: '3-5 Years',
        serviceRequired: 'Interview Preparation & Support',
        message: 'Preparing for backend system design rounds next week.',
        status: 'Closed',
        statusHistory: [{ status: 'New', changedBy: null, changedAt: pastDate }],
        internalNotes: [],
        nextFollowUpAt: pastDate, // Closed records must NOT count as overdue
        followUpNote: '',
        createdAt: new Date('2026-11-22T10:00:00Z'),
      },
    ]);

    const destroyedPublicIds = [];
    const fakeCloudinary = {
      utils: {
        private_download_url(publicId, format, options) {
          assert.equal(options.type, 'authenticated');
          assert.equal(options.resource_type, 'raw');
          return `https://api.cloudinary.com/v1_1/demo/raw/authenticated/${publicId}.${format}?exp=${options.expires_at}`;
        },
      },
      uploader: {
        async destroy(publicId) {
          if (failCloudinaryDelete) {
            throw new Error('Cloudinary delete error');
          }
          destroyedPublicIds.push(publicId);
          return { result: 'ok' };
        },
      },
    };

    const fakeFetch = async () =>
      new Response(Buffer.from('%PDF-1.7\n%mock-stream', 'ascii'), {
        status: 200,
      });

    const candidateController = createCandidateController({
      CandidateModel,
      removeResume: (publicId, opts) =>
        deletePrivateResume(publicId, { ...opts, cloudinaryClient: fakeCloudinary }),
      getSignedResume: (resume) =>
        generateSignedResumeUrl(resume, { cloudinaryClient: fakeCloudinary }),
      fetchRemoteResume: fakeFetch,
    });

    const inquiryController = createInquiryController({ InquiryModel });
    const adminController = createAdminController({
      fetchDashboardStats: () =>
        getDashboardStats({ CandidateModel, InquiryModel }),
    });

    const authRouter = Router();
    authRouter.post('/login', validateBody(loginSchema), login);

    const adminRouter = createAdminRoutes({
      authMiddleware: requireAdmin,
      adminController,
      candidateController,
      inquiryController,
    });

    const app = createApp({
      apiLimiter: (_req, _res, next) => next(),
      authRouter,
      adminRouter,
    });

    const server = await startServer(app);
    const { port } = server.address();
    const baseUrl = `http://127.0.0.1:${port}`;

    const loginRes = await fetch(`${baseUrl}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: adminDoc.email, password }),
    });
    const cookie = (loginRes.headers.get('set-cookie') || '').split(';')[0];

    return {
      baseUrl,
      cookie,
      adminDoc,
      destroyedPublicIds,
      cleanup: async () => {
        Admin.findOne = origFindOne;
        Admin.findById = origFindById;
        await stopServer(server);
      },
    };
  };

  it('blocks unauthenticated, tampered, and inactive admin requests across /api/admin/*', async () => {
    const ctx = await setupTestHarness();
    try {
      const protectedEndpoints = [
        ['GET', '/api/admin/stats'],
        ['GET', '/api/admin/candidates'],
        ['GET', `/api/admin/candidates/${cand1Id}`],
        ['PATCH', `/api/admin/candidates/${cand1Id}/status`],
        ['POST', `/api/admin/candidates/${cand1Id}/notes`],
        ['PATCH', `/api/admin/candidates/${cand1Id}/follow-up`],
        ['GET', `/api/admin/candidates/${cand1Id}/resume`],
        ['DELETE', `/api/admin/candidates/${cand1Id}`],
        ['GET', '/api/admin/inquiries'],
        ['PATCH', `/api/admin/inquiries/${inq1Id}/status`],
      ];

      for (const [method, path] of protectedEndpoints) {
        const res = await fetch(`${ctx.baseUrl}${path}`, { method });
        assert.equal(res.status, 401, `Expected 401 for unauthenticated ${method} ${path}`);
      }

      // Tampered JWT cookie -> 401
      const badTokenRes = await fetch(`${ctx.baseUrl}/api/admin/stats`, {
        headers: { Cookie: 'itcs_admin_token=invalid.jwt.token' },
      });
      assert.equal(badTokenRes.status, 401);

      // Inactive admin -> 403
      ctx.adminDoc.isActive = false;
      const inactiveToken = jwt.sign(
        { sub: adminId, role: 'super_admin' },
        process.env.JWT_SECRET,
        { expiresIn: '1h' }
      );
      const inactiveRes = await fetch(`${ctx.baseUrl}/api/admin/stats`, {
        headers: { Cookie: `itcs_admin_token=${inactiveToken}` },
      });
      assert.equal(inactiveRes.status, 403);
    } finally {
      await ctx.cleanup();
    }
  });

  it('returns real MongoDB stats from GET /api/admin/stats without exposing resume.publicId', async () => {
    const ctx = await setupTestHarness();
    try {
      const res = await fetch(`${ctx.baseUrl}/api/admin/stats`, {
        headers: { Cookie: ctx.cookie },
      });
      assert.equal(res.status, 200);
      const body = await res.json();

      assert.equal(body.success, true);
      assert.equal(body.data.totalCandidates, 2);
      assert.equal(body.data.totalInquiries, 2);
      assert.equal(body.data.newInquiries, 1);
      assert.equal(body.data.profilesUnderReview, 1);
      assert.equal(body.data.assistanceInProgress, 1);
      assert.equal(body.data.overdueFollowUps, 1); // Closed inquiry excluded
      assert.equal(body.data.recentCandidates.length, 2);
      assert.equal(body.data.recentCandidates[0].resume.publicId, undefined);
    } finally {
      await ctx.cleanup();
    }
  });

  it('supports candidate pagination, search/filters, status workflow, notes, follow-up, and private resume access', async () => {
    const ctx = await setupTestHarness();
    try {
      const authHeaders = {
        Cookie: ctx.cookie,
        'Content-Type': 'application/json',
        'X-Requested-With': 'XMLHttpRequest',
      };

      // Pagination & consent filter
      const listRes = await fetch(
        `${ctx.baseUrl}/api/admin/candidates?page=1&limit=1&consentToShare=true`,
        { headers: { Cookie: ctx.cookie } }
      );
      assert.equal(listRes.status, 200);
      const listJson = await listRes.json();
      assert.equal(listJson.data.items.length, 1);
      assert.equal(listJson.data.pagination.total, 1);
      assert.equal(listJson.data.items[0].fullName, 'Alice Rivera');
      assert.equal(listJson.data.items[0].resume.publicId, undefined);

      // Search with regex special chars (".NET") safely
      const searchRes = await fetch(
        `${ctx.baseUrl}/api/admin/candidates?search=${encodeURIComponent('.NET')}`,
        { headers: { Cookie: ctx.cookie } }
      );
      assert.equal(searchRes.status, 200);
      const searchJson = await searchRes.json();
      assert.equal(searchJson.data.items.length, 1);
      assert.equal(searchJson.data.items[0].fullName, 'Brian Chen');

      // Invalid ObjectId -> 400; missing ObjectId -> 404
      const badIdRes = await fetch(`${ctx.baseUrl}/api/admin/candidates/not-an-id`, {
        headers: { Cookie: ctx.cookie },
      });
      assert.equal(badIdRes.status, 400);

      const notFoundRes = await fetch(`${ctx.baseUrl}/api/admin/candidates/${missingId}`, {
        headers: { Cookie: ctx.cookie },
      });
      assert.equal(notFoundRes.status, 404);

      // Status transition + invalid status rejection
      const badStatusRes = await fetch(
        `${ctx.baseUrl}/api/admin/candidates/${cand1Id}/status`,
        {
          method: 'PATCH',
          headers: authHeaders,
          body: JSON.stringify({ status: 'Hired' }),
        }
      );
      assert.equal(badStatusRes.status, 400);

      const okStatusRes = await fetch(
        `${ctx.baseUrl}/api/admin/candidates/${cand1Id}/status`,
        {
          method: 'PATCH',
          headers: authHeaders,
          body: JSON.stringify({ status: 'Contacted' }),
        }
      );
      assert.equal(okStatusRes.status, 200);
      const statusJson = await okStatusRes.json();
      assert.equal(statusJson.data.candidate.status, 'Contacted');
      assert.equal(statusJson.data.candidate.statusHistory.length, 2);

      // Add internal note
      const noteRes = await fetch(
        `${ctx.baseUrl}/api/admin/candidates/${cand1Id}/notes`,
        {
          method: 'POST',
          headers: authHeaders,
          body: JSON.stringify({ note: 'Spoke about Austin hybrid cloud roles.' }),
        }
      );
      assert.equal(noteRes.status, 201);
      const noteJson = await noteRes.json();
      assert.equal(noteJson.data.internalNotes.length, 1);
      assert.equal(noteJson.data.internalNotes[0].createdByName, 'Lead Operator');

      // Update and clear follow-up date
      const followRes = await fetch(
        `${ctx.baseUrl}/api/admin/candidates/${cand1Id}/follow-up`,
        {
          method: 'PATCH',
          headers: authHeaders,
          body: JSON.stringify({
            nextFollowUpAt: '2026-12-10T15:00:00.000Z',
            followUpNote: 'Mock interview check-in',
          }),
        }
      );
      assert.equal(followRes.status, 200);
      const followJson = await followRes.json();
      assert.equal(followJson.data.candidate.followUpNote, 'Mock interview check-in');

      // Secure resume access: signed URL mode
      const resumeUrlRes = await fetch(
        `${ctx.baseUrl}/api/admin/candidates/${cand1Id}/resume`,
        { headers: { Cookie: ctx.cookie } }
      );
      assert.equal(resumeUrlRes.status, 200);
      const resumeUrlJson = await resumeUrlRes.json();
      assert.equal(resumeUrlJson.data.expiresInSeconds, 120);
      assert.equal(resumeUrlJson.data.filename, 'alice_resume.pdf');
      assert.match(resumeUrlJson.data.signedUrl, /raw\/authenticated/);

      // Secure resume access: authenticated stream mode
      const resumeStreamRes = await fetch(
        `${ctx.baseUrl}/api/admin/candidates/${cand1Id}/resume?download=stream`,
        { headers: { Cookie: ctx.cookie } }
      );
      assert.equal(resumeStreamRes.status, 200);
      assert.equal(resumeStreamRes.headers.get('x-content-type-options'), 'nosniff');
      assert.equal(resumeStreamRes.headers.get('cache-control'), 'no-store');
      assert.match(
        resumeStreamRes.headers.get('content-disposition') || '',
        /attachment; filename="alice_resume\.pdf"/
      );

      // Delete candidate -> removes Cloudinary resume and DB record
      const delRes = await fetch(`${ctx.baseUrl}/api/admin/candidates/${cand1Id}`, {
        method: 'DELETE',
        headers: {
          Cookie: ctx.cookie,
          'X-Requested-With': 'XMLHttpRequest',
        },
      });
      assert.equal(delRes.status, 200);
      assert.equal(ctx.destroyedPublicIds.length, 1);

      const afterDelRes = await fetch(`${ctx.baseUrl}/api/admin/candidates/${cand1Id}`, {
        headers: { Cookie: ctx.cookie },
      });
      assert.equal(afterDelRes.status, 404);
    } finally {
      await ctx.cleanup();
    }
  });

  it('aborts candidate DB deletion if private Cloudinary deletion fails', async () => {
    const ctx = await setupTestHarness({ failCloudinaryDelete: true });
    try {
      const delRes = await fetch(`${ctx.baseUrl}/api/admin/candidates/${cand1Id}`, {
        method: 'DELETE',
        headers: {
          Cookie: ctx.cookie,
          'X-Requested-With': 'XMLHttpRequest',
        },
      });
      assert.equal(delRes.status, 502);

      // Candidate must still exist
      const getRes = await fetch(`${ctx.baseUrl}/api/admin/candidates/${cand1Id}`, {
        headers: { Cookie: ctx.cookie },
      });
      assert.equal(getRes.status, 200);
    } finally {
      await ctx.cleanup();
    }
  });

  it('supports inquiry listing, filtering, status updates, notes, follow-ups, and deletion', async () => {
    const ctx = await setupTestHarness();
    try {
      const authHeaders = {
        Cookie: ctx.cookie,
        'Content-Type': 'application/json',
        'X-Requested-With': 'XMLHttpRequest',
      };

      const filterRes = await fetch(
        `${ctx.baseUrl}/api/admin/inquiries?status=New&serviceRequired=${encodeURIComponent(
          'Resume Enhancement & Optimization'
        )}`,
        { headers: { Cookie: ctx.cookie } }
      );
      assert.equal(filterRes.status, 200);
      const filterJson = await filterRes.json();
      assert.equal(filterJson.data.items.length, 1);
      assert.equal(filterJson.data.items[0].fullName, 'Sam Patel');

      // Get single inquiry
      const detailRes = await fetch(`${ctx.baseUrl}/api/admin/inquiries/${inq1Id}`, {
        headers: { Cookie: ctx.cookie },
      });
      assert.equal(detailRes.status, 200);

      // Status update
      const statusRes = await fetch(
        `${ctx.baseUrl}/api/admin/inquiries/${inq1Id}/status`,
        {
          method: 'PATCH',
          headers: authHeaders,
          body: JSON.stringify({ status: 'Assistance in Progress' }),
        }
      );
      assert.equal(statusRes.status, 200);
      assert.equal((await statusRes.json()).data.inquiry.status, 'Assistance in Progress');

      // Add note
      const noteRes = await fetch(
        `${ctx.baseUrl}/api/admin/inquiries/${inq1Id}/notes`,
        {
          method: 'POST',
          headers: authHeaders,
          body: JSON.stringify({ note: 'Sent intake calendar invite.' }),
        }
      );
      assert.equal(noteRes.status, 201);
      assert.equal((await noteRes.json()).data.internalNotes.length, 1);

      // Follow-up update + invalid date check
      const badFollow = await fetch(
        `${ctx.baseUrl}/api/admin/inquiries/${inq1Id}/follow-up`,
        {
          method: 'PATCH',
          headers: authHeaders,
          body: JSON.stringify({ nextFollowUpAt: 'not-a-date' }),
        }
      );
      assert.equal(badFollow.status, 400);

      const okFollow = await fetch(
        `${ctx.baseUrl}/api/admin/inquiries/${inq1Id}/follow-up`,
        {
          method: 'PATCH',
          headers: authHeaders,
          body: JSON.stringify({
            nextFollowUpAt: '2026-12-05T16:00:00.000Z',
            followUpNote: 'Confirm resume draft review',
          }),
        }
      );
      assert.equal(okFollow.status, 200);

      // Delete inquiry
      const delRes = await fetch(`${ctx.baseUrl}/api/admin/inquiries/${inq1Id}`, {
        method: 'DELETE',
        headers: {
          Cookie: ctx.cookie,
          'X-Requested-With': 'XMLHttpRequest',
        },
      });
      assert.equal(delRes.status, 200);
    } finally {
      await ctx.cleanup();
    }
  });

  it('enforces CSRF protection on cookie mutations and validates production env rules', async () => {
    const ctx = await setupTestHarness();
    try {
      // Missing X-Requested-With on cookie-authenticated mutation -> 403
      const missingHeaderRes = await fetch(
        `${ctx.baseUrl}/api/admin/candidates/${cand1Id}/status`,
        {
          method: 'PATCH',
          headers: {
            Cookie: ctx.cookie,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ status: 'Contacted' }),
        }
      );
      assert.equal(missingHeaderRes.status, 403);
      assert.equal((await missingHeaderRes.json()).error.code, 'CSRF_HEADER_REQUIRED');

      // Disallowed Origin header -> 403 CORS_FORBIDDEN
      const badOriginRes = await fetch(
        `${ctx.baseUrl}/api/admin/candidates/${cand1Id}/status`,
        {
          method: 'PATCH',
          headers: {
            Cookie: ctx.cookie,
            'Content-Type': 'application/json',
            'X-Requested-With': 'XMLHttpRequest',
            Origin: 'https://evil.example.com',
          },
          body: JSON.stringify({ status: 'Contacted' }),
        }
      );
      assert.equal(badOriginRes.status, 403);
      assert.equal((await badOriginRes.json()).error.code, 'CORS_FORBIDDEN');

      // Disallowed Referer header without Origin -> 403 CSRF_ORIGIN_MISMATCH
      const badRefererRes = await fetch(
        `${ctx.baseUrl}/api/admin/candidates/${cand1Id}/status`,
        {
          method: 'PATCH',
          headers: {
            Cookie: ctx.cookie,
            'Content-Type': 'application/json',
            'X-Requested-With': 'XMLHttpRequest',
            Referer: 'https://evil.example.com/form',
          },
          body: JSON.stringify({ status: 'Contacted' }),
        }
      );
      assert.equal(badRefererRes.status, 403);
      assert.equal((await badRefererRes.json()).error.code, 'CSRF_ORIGIN_MISMATCH');

      // Production env validation checks CLIENT_ORIGIN requirement and rejects wildcard
      const prevNodeEnv = process.env.NODE_ENV;
      const prevMongo = process.env.MONGODB_URI;
      const prevOrigin = process.env.CLIENT_ORIGIN;
      const prevJwt = process.env.JWT_SECRET;
      try {
        process.env.NODE_ENV = 'production';
        process.env.MONGODB_URI = 'mongodb+srv://user:pass@cluster.example.net/db';
        process.env.JWT_SECRET = 'a'.repeat(40);
        delete process.env.CLIENT_ORIGIN;
        assert.throws(() => validateProductionEnv(), /CLIENT_ORIGIN/);

        process.env.CLIENT_ORIGIN = '*';
        assert.throws(() => validateProductionEnv(), /wildcard/);
      } finally {
        process.env.NODE_ENV = prevNodeEnv;
        if (prevMongo === undefined) delete process.env.MONGODB_URI;
        else process.env.MONGODB_URI = prevMongo;
        if (prevOrigin === undefined) delete process.env.CLIENT_ORIGIN;
        else process.env.CLIENT_ORIGIN = prevOrigin;
        if (prevJwt === undefined) delete process.env.JWT_SECRET;
        else process.env.JWT_SECRET = prevJwt;
      }
    } finally {
      await ctx.cleanup();
    }
  });
});
