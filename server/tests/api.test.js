import { describe, it, beforeEach, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import bcrypt from 'bcryptjs';
import { createApp } from '../src/app.js';
import { createPublicRoutes } from '../src/routes/publicRoutes.js';
import { createAuthRoutes } from '../src/routes/authRoutes.js';
import { createInquiryController } from '../src/controllers/inquiryController.js';
import { createCandidateController } from '../src/controllers/candidateController.js';
import { uploadPrivateResume } from '../src/services/storageService.js';
import { sendInquiryNotifications } from '../src/services/emailService.js';
import { MAX_RESUME_BYTES } from '../src/utils/constants.js';
import { validateProductionEnv } from '../src/config/env.js';
import Admin from '../src/models/Admin.js';
import Candidate from '../src/models/Candidate.js';
import { login, logout, me } from '../src/controllers/authController.js';
import { requireAdmin } from '../src/middleware/authMiddleware.js';
import { validateBody } from '../src/middleware/validateRequest.js';
import { loginSchema } from '../src/validators/authValidator.js';
import rateLimit from 'express-rate-limit';
import { Router } from 'express';

const startTestServer = (app) =>
  new Promise((resolve) => {
    const server = app.listen(0, () => resolve(server));
  });

const stopTestServer = (server) =>
  new Promise((resolve) => {
    server.close(resolve);
  });

const buildMultipartCandidateForm = ({
  fileContent = Buffer.from('%PDF-1.7\n%valid resume', 'ascii'),
  filename = 'resume.pdf',
  mimeType = 'application/pdf',
  includeFile = true,
  fields = {},
} = {}) => {
  const form = new FormData();
  const defaults = {
    fullName: 'Taylor Brooks',
    email: 'taylor@example.com',
    phone: '(512) 555-0144',
    currentLocation: 'Dallas, TX',
    primaryTechnology: 'Java / Spring Boot',
    secondarySkills: 'AWS, Docker, PostgreSQL',
    totalExperience: '5-8 years',
    employmentStatus: 'Currently Employed',
    consentToReview: 'true',
    consentToShare: 'false',
    ...fields,
  };

  for (const [k, v] of Object.entries(defaults)) {
    if (v !== undefined && v !== null) {
      form.append(k, String(v));
    }
  }

  if (includeFile) {
    form.append('resume', new Blob([fileContent], { type: mimeType }), filename);
  }

  return form;
};

describe('Phase 1 Backend Core & Security Integration', () => {
  const originalEnv = { ...process.env };

  beforeEach(() => {
    process.env.NODE_ENV = 'test';
    process.env.JWT_SECRET = 'test-only-super-long-random-secret-key-at-least-32-chars';
  });

  afterEach(() => {
    process.env = { ...originalEnv };
  });

  it('rejects missing or short JWT_SECRET and malformed MONGODB_URI without exposing secrets', () => {
    process.env.NODE_ENV = 'production';
    process.env.MONGODB_URI = 'mongodb+srv://placeholder';
    process.env.CLIENT_ORIGIN = 'https://app.example.com';
    process.env.JWT_SECRET = 'too-short';

    assert.throws(() => validateProductionEnv(), /at least 32 characters/i);

    process.env.JWT_SECRET = 'super-secure-random-jwt-secret-at-least-32-chars';
    process.env.MONGODB_URI = '"mongodb+srv://secretuser:secretpass@cluster.example.net/db"';
    assert.throws(
      () => validateProductionEnv(),
      (err) =>
        /quotation marks/i.test(err.message) && !err.message.includes('secretpass')
    );

    process.env.MONGODB_URI = 'MONGODB_URI=mongodb+srv://secretuser:secretpass@cluster.example.net/db';
    assert.throws(
      () => validateProductionEnv(),
      (err) =>
        /MONGODB_URI="/i.test(err.message) && !err.message.includes('secretpass')
    );

    process.env.MONGODB_URI = 'https://cloud.mongodb.com/v2/cluster';
    assert.throws(
      () => validateProductionEnv(),
      /start with "mongodb:\/\/" or "mongodb\+srv:\/\/"/i
    );
  });

  it('creates an inquiry via POST /api/inquiries and survives SMTP failure gracefully', async () => {
    const saved = [];
    const fakeInquiryModel = {
      async create(doc) {
        const record = { _id: 'inq_123', ...doc, createdAt: new Date() };
        saved.push(record);
        return record;
      },
    };

    const failingTransporter = {
      async sendMail() {
        throw new Error('Simulated SMTP outage');
      },
    };

    process.env.SMTP_HOST = 'smtp.example.com';
    process.env.SMTP_USER = 'user';
    process.env.SMTP_PASS = 'pass';
    process.env.EMAIL_FROM = 'noreply@example.com';
    process.env.ADMIN_NOTIFICATION_EMAIL = 'admin@example.com';

    const app = createApp({
      apiLimiter: (_req, _res, next) => next(),
      publicRouter: createPublicRoutes({
        limiter: (_req, _res, next) => next(),
        inquiryController: createInquiryController({
          InquiryModel: fakeInquiryModel,
          notifyInquiry: (inq) =>
            sendInquiryNotifications(inq, { transporter: failingTransporter }),
        }),
      }),
    });

    const server = await startTestServer(app);
    try {
      const { port } = server.address();

      // Invalid payload -> 400 VALIDATION_ERROR
      const badRes = await fetch(`http://127.0.0.1:${port}/api/inquiries`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fullName: 'A' }),
      });
      assert.equal(badRes.status, 400);
      const badJson = await badRes.json();
      assert.equal(badJson.success, false);
      assert.equal(badJson.error.code, 'VALIDATION_ERROR');

      // Valid payload -> 201 Created despite simulated SMTP failure
      const okRes = await fetch(`http://127.0.0.1:${port}/api/inquiries`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: 'Taylor Brooks',
          email: 'taylor@example.com',
          phone: '512-555-0144',
          experience: '6-10 Years',
          serviceRequired: 'Interview Preparation & Support',
          message: 'Seeking mock system design and behavioral coaching sessions.',
        }),
      });
      assert.equal(okRes.status, 201);
      const okJson = await okRes.json();
      assert.equal(okJson.success, true);
      assert.equal(okJson.data.status, 'New');
      assert.equal(saved.length, 1);
    } finally {
      await stopTestServer(server);
    }
  });

  it('enforces file type, size, magic-bytes, consent, private upload, and rollback on POST /api/candidates', async () => {
    let uploadCalls = 0;
    let deleteCalls = 0;
    let failNextDbSave = false;

    const fakeCloudinary = {
      uploader: {
        upload_stream(options, cb) {
          uploadCalls += 1;
          assert.equal(options.resource_type, 'raw');
          assert.equal(options.type, 'authenticated');
          return {
            end() {
              cb(null, {
                public_id: `${options.folder}/${options.public_id}`,
                resource_type: 'raw',
                type: 'authenticated',
              });
            },
          };
        },
        async destroy() {
          deleteCalls += 1;
        },
      },
    };

    const fakeCandidateModel = {
      async create(doc) {
        if (failNextDbSave) {
          throw new Error('Simulated DB write error');
        }
        return { _id: 'cand_001', ...doc, createdAt: new Date() };
      },
    };

    const app = createApp({
      apiLimiter: (_req, _res, next) => next(),
      publicRouter: createPublicRoutes({
        limiter: (_req, _res, next) => next(),
        candidateController: createCandidateController({
          CandidateModel: fakeCandidateModel,
          uploadResume: (file) =>
            uploadPrivateResume(file, { cloudinaryClient: fakeCloudinary }),
          removeResume: async () => {
            deleteCalls += 1;
          },
          notifyCandidate: async () => ({ sent: true }),
        }),
      }),
    });

    const server = await startTestServer(app);
    try {
      const { port } = server.address();
      const url = `http://127.0.0.1:${port}/api/candidates`;

      // 1. Missing consent -> 400 (must NOT upload to Cloudinary)
      const noConsentRes = await fetch(url, {
        method: 'POST',
        body: buildMultipartCandidateForm({ fields: { consentToReview: 'false' } }),
      });
      assert.equal(noConsentRes.status, 400);
      assert.equal(uploadCalls, 0);

      // 2. Legacy .doc extension -> 415 UNSUPPORTED_MEDIA_TYPE
      const docRes = await fetch(url, {
        method: 'POST',
        body: buildMultipartCandidateForm({
          filename: 'old.doc',
          mimeType: 'application/msword',
        }),
      });
      assert.equal(docRes.status, 415);

      // 3. Spoofed PDF bytes -> 415 UNSUPPORTED_MEDIA_TYPE
      const spoofRes = await fetch(url, {
        method: 'POST',
        body: buildMultipartCandidateForm({
          fileContent: Buffer.from('NOT_A_PDF_EXECUTABLE', 'ascii'),
          filename: 'fake.pdf',
          mimeType: 'application/pdf',
        }),
      });
      assert.equal(spoofRes.status, 415);

      // 4. Oversized (> 5 MB) -> 413 FILE_TOO_LARGE
      const hugeRes = await fetch(url, {
        method: 'POST',
        body: buildMultipartCandidateForm({
          fileContent: Buffer.alloc(MAX_RESUME_BYTES + 1024, 0x41),
          filename: 'huge.pdf',
          mimeType: 'application/pdf',
        }),
      });
      assert.equal(hugeRes.status, 413);

      // 5. Missing file -> 400 RESUME_REQUIRED
      const missingFileRes = await fetch(url, {
        method: 'POST',
        body: buildMultipartCandidateForm({ includeFile: false }),
      });
      assert.equal(missingFileRes.status, 400);

      // 6. Valid submission -> 201 Created with authenticated storage
      const okRes = await fetch(url, {
        method: 'POST',
        body: buildMultipartCandidateForm(),
      });
      assert.equal(okRes.status, 201);
      const okJson = await okRes.json();
      assert.equal(okJson.success, true);
      assert.equal(okJson.data.status, 'New');
      assert.equal(okJson.data.consentToShare, false);
      assert.equal(uploadCalls, 1);

      // 7. DB failure triggers Cloudinary orphan cleanup
      failNextDbSave = true;
      const dbErrRes = await fetch(url, {
        method: 'POST',
        body: buildMultipartCandidateForm(),
      });
      assert.equal(dbErrRes.status, 500);
      assert.equal(deleteCalls, 1);
    } finally {
      await stopTestServer(server);
    }
  });

  it('handles admin login, HttpOnly cookie auth, /me, logout, and rate limiting securely', async () => {
    const password = 'VeryStrongAdminPass#2026';
    const passwordHash = await bcrypt.hash(password, 10);
    const fakeAdminDoc = {
      _id: '6749a0b1c2d3e4f5a6b7c8d9',
      name: 'Primary Admin',
      email: 'admin@independentit.test',
      passwordHash,
      role: 'super_admin',
      isActive: true,
      async save() {
        return this;
      },
    };

    // Stub Admin Mongoose queries cleanly in-memory for this test
    const origFindOne = Admin.findOne;
    const origFindById = Admin.findById;

    Admin.findOne = ({ email }) => ({
      select: async () => (email === fakeAdminDoc.email ? fakeAdminDoc : null),
    });
    Admin.findById = (id) => ({
      select: async () => (id === fakeAdminDoc._id ? fakeAdminDoc : null),
    });

    const tightLoginLimiter = rateLimit({
      windowMs: 60_000,
      max: 2,
      skipSuccessfulRequests: true,
      message: {
        success: false,
        error: { code: 'RATE_LIMIT_EXCEEDED', message: 'Too many attempts' },
      },
    });

    const authRouter = Router();
    authRouter.post('/login', tightLoginLimiter, validateBody(loginSchema), login);
    authRouter.post('/logout', logout);
    authRouter.get('/me', requireAdmin, me);

    const app = createApp({
      apiLimiter: (_req, _res, next) => next(),
      authRouter,
    });

    const server = await startTestServer(app);
    try {
      const { port } = server.address();
      const base = `http://127.0.0.1:${port}/api/auth`;

      // Unauthenticated /me -> 401
      const unauthMe = await fetch(`${base}/me`);
      assert.equal(unauthMe.status, 401);

      // Bad password -> 401
      const badLogin1 = await fetch(`${base}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: fakeAdminDoc.email, password: 'wrong' }),
      });
      assert.equal(badLogin1.status, 401);

      // Valid login -> 200 + HttpOnly cookie (never returning passwordHash)
      const okLogin = await fetch(`${base}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: fakeAdminDoc.email, password }),
      });
      assert.equal(okLogin.status, 200);
      const setCookie = okLogin.headers.get('set-cookie') || '';
      assert.match(setCookie, /itcs_admin_token=/);
      assert.match(setCookie, /HttpOnly/i);
      const loginJson = await okLogin.json();
      assert.equal(loginJson.data.admin.passwordHash, undefined);

      const cookiePair = setCookie.split(';')[0];

      // Authenticated /me -> 200
      const authMe = await fetch(`${base}/me`, {
        headers: { Cookie: cookiePair },
      });
      assert.equal(authMe.status, 200);
      const meJson = await authMe.json();
      assert.equal(meJson.data.admin.email, fakeAdminDoc.email);

      // Logout clears cookie
      const logoutRes = await fetch(`${base}/logout`, { method: 'POST' });
      assert.equal(logoutRes.status, 200);
      assert.match(logoutRes.headers.get('set-cookie') || '', /itcs_admin_token=;/);

      // Rate limiter triggers 429 on 3rd failed login
      await fetch(`${base}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: fakeAdminDoc.email, password: 'wrong' }),
      });
      const rateLimitedRes = await fetch(`${base}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: fakeAdminDoc.email, password: 'wrong' }),
      });
      assert.equal(rateLimitedRes.status, 429);
    } finally {
      Admin.findOne = origFindOne;
      Admin.findById = origFindById;
      await stopTestServer(server);
    }
  });

  it('enforces Admin passwordHash select:false and Candidate consentToReview:true at schema level', () => {
    assert.equal(Admin.schema.path('passwordHash').options.select, false);

    const invalidCandidate = new Candidate({
      fullName: 'Test User',
      email: 'test@example.com',
      phone: '5125550100',
      currentLocation: 'Austin, TX',
      primaryTechnology: 'Node.js',
      secondarySkills: ['Express'],
      totalExperience: '4 years',
      employmentStatus: 'Actively Looking',
      resume: {
        publicId: 'folder/id',
        originalFilename: 'cv.pdf',
        mimeType: 'application/pdf',
        fileSizeBytes: 1024,
      },
      consentToReview: false,
    });
    const err = invalidCandidate.validateSync();
    assert.ok(err?.errors?.consentToReview);
  });
});
