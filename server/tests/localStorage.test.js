import { describe, it, beforeEach, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { Router } from 'express';
import { createApp } from '../src/app.js';
import { createPublicRoutes } from '../src/routes/publicRoutes.js';
import { createAdminRoutes } from '../src/routes/adminRoutes.js';
import { createCandidateController } from '../src/controllers/candidateController.js';
import { createInquiryController } from '../src/controllers/inquiryController.js';
import { createAdminController } from '../src/controllers/adminController.js';
import { login } from '../src/controllers/authController.js';
import { requireAdmin } from '../src/middleware/authMiddleware.js';
import { validateBody } from '../src/middleware/validateRequest.js';
import { loginSchema } from '../src/validators/authValidator.js';
import { getEnv } from '../src/config/env.js';
import { sendCandidateNotifications, sendInquiryNotifications } from '../src/services/emailService.js';
import {
  deletePrivateResume,
  readLocalResumeBuffer,
  resolveSafeLocalResumePath,
  uploadPrivateResume,
} from '../src/services/storageService.js';
import { MAX_RESUME_BYTES } from '../src/utils/constants.js';
import Admin from '../src/models/Admin.js';

const DOCX_MIME =
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document';

const buildMockDocxBuffer = () => {
  const filenames = ['[Content_Types].xml', 'word/document.xml'];
  const localChunks = [];
  const centralChunks = [];
  let offset = 0;

  for (const name of filenames) {
    const nameBuf = Buffer.from(name, 'utf8');
    const localHeader = Buffer.alloc(30);
    localHeader.writeUInt32LE(0x04034b50, 0);
    localHeader.writeUInt16LE(20, 4);
    localHeader.writeUInt16LE(nameBuf.length, 26);
    localChunks.push(localHeader, nameBuf);

    const centralHeader = Buffer.alloc(46);
    centralHeader.writeUInt32LE(0x02014b50, 0);
    centralHeader.writeUInt16LE(20, 4);
    centralHeader.writeUInt16LE(20, 6);
    centralHeader.writeUInt16LE(nameBuf.length, 28);
    centralHeader.writeUInt32LE(offset, 42);
    centralChunks.push(centralHeader, nameBuf);
    offset += localHeader.length + nameBuf.length;
  }

  const centralDir = Buffer.concat(centralChunks);
  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(0x06054b50, 0);
  eocd.writeUInt16LE(filenames.length, 8);
  eocd.writeUInt16LE(filenames.length, 10);
  eocd.writeUInt32LE(centralDir.length, 12);
  eocd.writeUInt32LE(offset, 16);

  return Buffer.concat([...localChunks, centralDir, eocd]);
};

const buildCandidateForm = ({
  fileContent = Buffer.from('%PDF-1.7\n%synthetic-dummy-resume', 'ascii'),
  filename = 'dummy_resume.pdf',
  mimeType = 'application/pdf',
} = {}) => {
  const form = new FormData();
  const fields = {
    fullName: 'Dummy Test User',
    email: 'dummy.user@example.com',
    phone: '(512) 555-0199',
    currentLocation: 'Austin, TX',
    primaryTechnology: 'Node.js / React',
    secondarySkills: 'MongoDB, Express, AWS',
    totalExperience: '3-5 years',
    employmentStatus: 'Actively Looking',
    consentToReview: 'true',
    consentToShare: 'false',
  };
  for (const [key, val] of Object.entries(fields)) {
    form.append(key, val);
  }
  form.append('resume', new Blob([fileContent], { type: mimeType }), filename);
  return form;
};

const startServer = (app) =>
  new Promise((resolve) => {
    const server = app.listen(0, () => resolve(server));
  });

const stopServer = (server) =>
  new Promise((resolve) => {
    server.close(resolve);
  });

describe('Stage B: Private Local Resume Storage, Security & Deletion', () => {
  const originalEnv = { ...process.env };
  let tempRootDir = '';
  let privateResumeDir = '';
  let outsideSecretPath = '';

  beforeEach(async () => {
    tempRootDir = await fs.mkdtemp(path.join(os.tmpdir(), 'itcs-local-resumes-'));
    privateResumeDir = path.join(tempRootDir, 'private-uploads', 'resumes');
    outsideSecretPath = path.join(tempRootDir, 'outside-secret.txt');
    await fs.mkdir(privateResumeDir, { recursive: true });
    await fs.writeFile(outsideSecretPath, 'TOP_SECRET_DO_NOT_READ', 'utf8');

    process.env.NODE_ENV = 'test';
    process.env.JWT_SECRET = 'test-only-super-long-random-secret-key-at-least-32-chars';
    process.env.RESUME_STORAGE_MODE = 'local';
    process.env.LOCAL_RESUME_DIR = privateResumeDir;
    delete process.env.CLOUDINARY_CLOUD_NAME;
    delete process.env.CLOUDINARY_API_KEY;
    delete process.env.CLOUDINARY_API_SECRET;
    delete process.env.SMTP_HOST;
    delete process.env.SMTP_USER;
    delete process.env.SMTP_PASS;
  });

  afterEach(async () => {
    process.env = { ...originalEnv };
    if (tempRootDir) {
      await fs.rm(tempRootDir, { recursive: true, force: true });
    }
  });

  it('defaults private resume directory outside client public and dist folders', () => {
    delete process.env.LOCAL_RESUME_DIR;
    const cfg = getEnv();
    assert.ok(
      cfg.localResumeDir.endsWith(path.join('server', 'private-uploads', 'resumes'))
    );
    assert.equal(cfg.localResumeDir.includes(`${path.sep}public${path.sep}`), false);
    assert.equal(cfg.localResumeDir.includes(`${path.sep}dist${path.sep}`), false);
  });

  it('rejects path traversal and unsafe keys outside private local directory', async () => {
    const badKeys = [
      '../outside-secret.txt',
      '..\\outside-secret.txt',
      '../../etc/passwd',
      'subdir/resume.pdf',
      'subdir\\resume.pdf',
      '..%2foutside-secret.txt',
      'bad$key.pdf',
      'resume\0.pdf',
      '',
    ];

    for (const key of badKeys) {
      assert.throws(
        () => resolveSafeLocalResumePath(key, privateResumeDir),
        (err) => err.statusCode === 400 && err.code === 'INVALID_RESUME_KEY',
        `Expected traversal/unsafe key rejection for "${key}"`
      );

      if (key === '') {
        await assert.rejects(
          () => readLocalResumeBuffer({ publicId: key }, { localDir: privateResumeDir }),
          (err) => err.statusCode === 404 && err.code === 'RESUME_NOT_FOUND'
        );
      } else {
        await assert.rejects(
          () => readLocalResumeBuffer({ publicId: key }, { localDir: privateResumeDir }),
          (err) => err.statusCode === 400 && err.code === 'INVALID_RESUME_KEY'
        );
      }
    }

    // Also confirm outside secret file cannot be accessed by deletion helper
    await assert.rejects(
      () =>
        deletePrivateResume('../outside-secret.txt', {
          storageProvider: 'local',
          localDir: privateResumeDir,
          throwOnError: true,
        }),
      (err) => err.statusCode === 400 && err.code === 'INVALID_RESUME_KEY'
    );
    const stillThere = await fs.readFile(outsideSecretPath, 'utf8');
    assert.equal(stillThere, 'TOP_SECRET_DO_NOT_READ');
  });

  it('uploads PDF & DOCX locally, enforces types/5MB limits, streams to admins with security headers, and cleans up on delete', async () => {
    const candidateId = '6749a0b1c2d3e4f5a6b7c8e9';
    const adminId = '6749a0b1c2d3e4f5a6b7c8d1';
    const password = 'StageB!StrongPassword123';
    const passwordHash = await bcrypt.hash(password, 10);
    const adminDoc = {
      _id: adminId,
      name: 'Test Admin',
      email: 'admin@example.com',
      passwordHash,
      role: 'super_admin',
      isActive: true,
      async save() {},
    };

    const origFindOne = Admin.findOne;
    const origFindById = Admin.findById;
    Admin.findOne = () => ({
      select: async () => adminDoc,
    });
    Admin.findById = (id) => ({
      select: async () => (id === adminId ? adminDoc : null),
    });

    const store = [];
    let failDbCreate = false;

    const FakeCandidateModel = {
      async create(doc) {
        if (failDbCreate) throw new Error('Simulated DB failure');
        const created = {
          _id: store.length === 0 ? candidateId : '6749a0b1c2d3e4f5a6b7c8ea',
          ...doc,
          createdAt: new Date(),
        };
        store.push(created);
        return created;
      },
      findById(id) {
        return {
          select() {
            return {
              lean: async () => {
                const found = store.find((c) => c._id === id);
                return found ? structuredClone(found) : null;
              },
            };
          },
        };
      },
      async deleteOne({ _id }) {
        const idx = store.findIndex((c) => c._id === _id);
        if (idx !== -1) store.splice(idx, 1);
        return { deletedCount: idx !== -1 ? 1 : 0 };
      },
    };

    const FakeInquiryModel = {
      countDocuments: async () => 0,
      find: () => ({ sort: () => ({ limit: () => ({ select: () => ({ lean: async () => [] }) }) }) }),
    };

    const candidateController = createCandidateController({
      CandidateModel: FakeCandidateModel,
      uploadResume: (file) => uploadPrivateResume(file, { localDir: privateResumeDir }),
      removeResume: (publicId, opts) =>
        deletePrivateResume(publicId, { ...opts, localDir: privateResumeDir }),
      readLocalResume: (resume) =>
        readLocalResumeBuffer(resume, { localDir: privateResumeDir }),
    });

    const authRouter = Router();
    authRouter.post('/login', validateBody(loginSchema), login);

    const adminRouter = createAdminRoutes({
      authMiddleware: requireAdmin,
      adminController: createAdminController({
        CandidateModel: FakeCandidateModel,
        InquiryModel: FakeInquiryModel,
      }),
      candidateController,
      inquiryController: createInquiryController({}),
    });

    const app = createApp({
      apiLimiter: (_req, _res, next) => next(),
      authRouter,
      publicRouter: createPublicRoutes({
        limiter: (_req, _res, next) => next(),
        candidateController,
      }),
      adminRouter,
    });

    const server = await startServer(app);
    try {
      const { port } = server.address();
      const baseUrl = `http://127.0.0.1:${port}`;

      // 1. Reject invalid type (.doc) & oversized (> 5 MB) without writing files
      const badTypeRes = await fetch(`${baseUrl}/api/candidates`, {
        method: 'POST',
        body: buildCandidateForm({
          fileContent: Buffer.from('NOT_A_PDF', 'ascii'),
          filename: 'bad.doc',
          mimeType: 'application/msword',
        }),
      });
      assert.equal(badTypeRes.status, 415);

      const bigRes = await fetch(`${baseUrl}/api/candidates`, {
        method: 'POST',
        body: buildCandidateForm({
          fileContent: Buffer.alloc(MAX_RESUME_BYTES + 2048, 0x41),
          filename: 'oversized.pdf',
          mimeType: 'application/pdf',
        }),
      });
      assert.equal(bigRes.status, 413);
      assert.deepEqual(await fs.readdir(privateResumeDir), []);

      // 2. Upload valid PDF locally
      const pdfBytes = Buffer.from('%PDF-1.7\n%stage-b-dummy-pdf-bytes', 'ascii');
      const pdfRes = await fetch(`${baseUrl}/api/candidates`, {
        method: 'POST',
        body: buildCandidateForm({
          fileContent: pdfBytes,
          filename: 'test_candidate.pdf',
          mimeType: 'application/pdf',
        }),
      });
      assert.equal(pdfRes.status, 201);
      assert.equal(store.length, 1);
      assert.equal(store[0].resume.storageProvider, 'local');
      assert.equal(store[0].resume.deliveryType, 'private_local');

      const storedPdfPath = resolveSafeLocalResumePath(
        store[0].resume.publicId,
        privateResumeDir
      );
      const diskPdf = await fs.readFile(storedPdfPath);
      assert.deepEqual(diskPdf, pdfBytes);

      // 3. Upload valid DOCX locally
      const docxBytes = buildMockDocxBuffer();
      const docxRes = await fetch(`${baseUrl}/api/candidates`, {
        method: 'POST',
        body: buildCandidateForm({
          fileContent: docxBytes,
          filename: 'test_candidate.docx',
          mimeType: DOCX_MIME,
        }),
      });
      assert.equal(docxRes.status, 201);
      assert.equal(store.length, 2);
      assert.equal(store[1].resume.storageProvider, 'local');

      // 4. DB failure rolls back local file cleanly
      failDbCreate = true;
      const beforeRollbackCount = (await fs.readdir(privateResumeDir)).length;
      const rollbackRes = await fetch(`${baseUrl}/api/candidates`, {
        method: 'POST',
        body: buildCandidateForm(),
      });
      assert.equal(rollbackRes.status, 500);
      assert.equal((await fs.readdir(privateResumeDir)).length, beforeRollbackCount);
      failDbCreate = false;

      // 5. Unauthenticated & tampered/inactive tokens CANNOT download resumes
      const unauthRes = await fetch(
        `${baseUrl}/api/admin/candidates/${candidateId}/resume?download=stream`
      );
      assert.equal(unauthRes.status, 401);

      const badJwtRes = await fetch(
        `${baseUrl}/api/admin/candidates/${candidateId}/resume?download=stream`,
        { headers: { Cookie: 'itcs_admin_token=bad.jwt.value' } }
      );
      assert.equal(badJwtRes.status, 401);

      adminDoc.isActive = false;
      const inactiveToken = jwt.sign(
        { sub: adminId, role: 'super_admin' },
        process.env.JWT_SECRET,
        { expiresIn: '1h' }
      );
      const inactiveRes = await fetch(
        `${baseUrl}/api/admin/candidates/${candidateId}/resume?download=stream`,
        { headers: { Cookie: `itcs_admin_token=${inactiveToken}` } }
      );
      assert.equal(inactiveRes.status, 403);
      adminDoc.isActive = true;

      // 6. Login & authenticated admin downloads resume with security headers
      const loginRes = await fetch(`${baseUrl}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: adminDoc.email, password }),
      });
      assert.equal(loginRes.status, 200);
      const cookie = (loginRes.headers.get('set-cookie') || '').split(';')[0];

      const metaRes = await fetch(
        `${baseUrl}/api/admin/candidates/${candidateId}/resume`,
        { headers: { Cookie: cookie } }
      );
      assert.equal(metaRes.status, 200);
      const metaJson = await metaRes.json();
      assert.equal(metaJson.data.storageProvider, 'local');
      assert.equal(
        metaJson.data.streamPath,
        `/api/admin/candidates/${candidateId}/resume?download=stream`
      );

      const streamRes = await fetch(`${baseUrl}${metaJson.data.streamPath}`, {
        headers: { Cookie: cookie },
      });
      assert.equal(streamRes.status, 200);
      assert.equal(streamRes.headers.get('cache-control'), 'no-store');
      assert.equal(streamRes.headers.get('x-content-type-options'), 'nosniff');
      assert.match(
        streamRes.headers.get('content-disposition') || '',
        /attachment; filename="test_candidate\.pdf"/
      );
      const streamedBuf = Buffer.from(await streamRes.arrayBuffer());
      assert.deepEqual(streamedBuf, pdfBytes);

      // 7. Deleting candidate removes both disk file & DB record
      const delRes = await fetch(`${baseUrl}/api/admin/candidates/${candidateId}`, {
        method: 'DELETE',
        headers: {
          Cookie: cookie,
          'X-Requested-With': 'XMLHttpRequest',
        },
      });
      assert.equal(delRes.status, 200);
      await assert.rejects(() => fs.access(storedPdfPath), { code: 'ENOENT' });

      // 8. Missing resume file on disk returns 404 safely on download, and deletion still succeeds
      const secondId = store[0]._id;
      const secondPath = resolveSafeLocalResumePath(
        store[0].resume.publicId,
        privateResumeDir
      );
      await fs.unlink(secondPath);

      const missingStreamRes = await fetch(
        `${baseUrl}/api/admin/candidates/${secondId}/resume?download=stream`,
        { headers: { Cookie: cookie } }
      );
      assert.equal(missingStreamRes.status, 404);
      assert.equal((await missingStreamRes.json()).error.code, 'RESUME_FILE_MISSING');

      const delMissingRes = await fetch(
        `${baseUrl}/api/admin/candidates/${secondId}`,
        {
          method: 'DELETE',
          headers: {
            Cookie: cookie,
            'X-Requested-With': 'XMLHttpRequest',
          },
        }
      );
      assert.equal(delMissingRes.status, 200);
      assert.equal(store.length, 0);
    } finally {
      Admin.findOne = origFindOne;
      Admin.findById = origFindById;
      await stopServer(server);
    }
  });

  it('logs safe console notifications without PII when SMTP is disabled', async () => {
    const logs = [];
    const origInfo = console.info;
    console.info = (...args) => logs.push(args.join(' '));

    try {
      const inqRes = await sendInquiryNotifications({
        _id: 'inq_safe_1',
        fullName: 'Secret Person Name',
        email: 'secret.person@example.com',
        phone: '555-000-1111',
        serviceRequired: 'Resume Enhancement & Optimization',
        status: 'New',
      });
      const candRes = await sendCandidateNotifications({
        _id: 'cand_safe_1',
        fullName: 'Secret Candidate Name',
        email: 'secret.candidate@example.com',
        phone: '555-000-2222',
        status: 'New',
        consentToShare: false,
        resume: { storageProvider: 'local' },
      });

      assert.equal(inqRes.mode, 'console');
      assert.equal(candRes.mode, 'console');
      assert.equal(logs.length, 2);

      const joined = logs.join('\n');
      assert.match(joined, /\[dev-notify\]/);
      assert.equal(joined.includes('Secret Person Name'), false);
      assert.equal(joined.includes('secret.person@example.com'), false);
      assert.equal(joined.includes('555-000-1111'), false);
      assert.equal(joined.includes('Secret Candidate Name'), false);
      assert.equal(joined.includes('secret.candidate@example.com'), false);
      assert.equal(joined.includes('555-000-2222'), false);
    } finally {
      console.info = origInfo;
    }
  });
});
