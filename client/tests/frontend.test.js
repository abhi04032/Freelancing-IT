import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  candidateFormSchema,
  inquiryFormSchema,
} from '../src/lib/validationSchemas.js';
import { apiRequest } from '../src/lib/apiClient.js';
import {
  downloadCandidateResumeFile,
  fetchAdminStats,
  fetchCandidates,
  loginAdmin,
} from '../src/lib/adminService.js';

const walkJsFiles = (dir) => {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...walkJsFiles(fullPath));
    } else if (/\.(js|jsx)$/.test(entry.name)) {
      files.push(fullPath);
    }
  }
  return files;
};

describe('Phase 4 Frontend Validation, Auth Client & Security Checks', () => {
  it('validates Candidate form schema enforcing review consent and optional sharing consent', () => {
    const valid = candidateFormSchema.safeParse({
      fullName: 'Jordan Taylor',
      email: 'jordan@example.com',
      phone: '(512) 555-0192',
      currentLocation: 'Austin, TX',
      primaryTechnology: 'AWS / Cloud Architecture',
      secondarySkills: 'Terraform, Kubernetes, Python',
      totalExperience: '5–8 Years',
      employmentStatus: 'Actively Looking',
      linkedinUrl: 'https://www.linkedin.com/in/jordan-taylor',
      consentToReview: true,
      consentToShare: false,
    });
    assert.equal(valid.success, true);

    const missingReviewConsent = candidateFormSchema.safeParse({
      fullName: 'Jordan Taylor',
      email: 'jordan@example.com',
      phone: '5125550192',
      currentLocation: 'Austin, TX',
      primaryTechnology: 'AWS',
      secondarySkills: 'Terraform',
      totalExperience: '5–8 Years',
      employmentStatus: 'Actively Looking',
      consentToReview: false,
      consentToShare: true,
    });
    assert.equal(missingReviewConsent.success, false);
  });

  it('validates General Inquiry form schema with required experience and service', () => {
    const valid = inquiryFormSchema.safeParse({
      fullName: 'Sam Patel',
      email: 'sam@example.com',
      phone: '3125550144',
      experience: '3–5 Years',
      serviceRequired: 'Resume Enhancement & Optimization',
      message: 'Looking for a comprehensive technical resume review.',
    });
    assert.equal(valid.success, true);

    const shortMessage = inquiryFormSchema.safeParse({
      fullName: 'Sam Patel',
      email: 'sam@example.com',
      phone: '3125550144',
      experience: '3–5 Years',
      serviceRequired: 'Resume Enhancement & Optimization',
      message: 'Too short',
    });
    assert.equal(shortMessage.success, false);
  });

  it('sends requests with credentials: "include" for HttpOnly cookie session handling', async () => {
    const originalFetch = globalThis.fetch;
    const calls = [];
    globalThis.fetch = async (url, init) => {
      calls.push({ url, init });
      return new Response(JSON.stringify({ success: true, data: {} }), {
        status: 200,
        headers: { 'content-type': 'application/json' },
      });
    };

    try {
      await loginAdmin({ email: 'admin@test.com', password: 'Password123!' });
      await fetchAdminStats();
      await fetchCandidates({ page: 2, status: 'New', search: 'aws' });
      await apiRequest('/api/auth/me');

      assert.equal(calls.length, 4);
      for (const c of calls) {
        assert.equal(c.init.credentials, 'include');
        assert.equal(c.init.headers['X-Requested-With'], 'XMLHttpRequest');
      }
      assert.equal(calls[0].url, '/api/auth/login');
      assert.equal(calls[1].url, '/api/admin/stats');
      assert.equal(
        calls[2].url,
        '/api/admin/candidates?page=2&status=New&search=aws'
      );
      assert.equal(calls[3].url, '/api/auth/me');
    } finally {
      globalThis.fetch = originalFetch;
    }
  });

  it('never stores auth tokens or credentials in localStorage or sessionStorage', () => {
    const srcDir = path.resolve(process.cwd(), 'src');
    const files = walkJsFiles(srcDir);
    assert.ok(files.length > 10);

    for (const file of files) {
      const content = fs.readFileSync(file, 'utf8');
      assert.equal(
        /localStorage|sessionStorage/.test(content),
        false,
        `Unexpected WebStorage usage in ${file}`
      );
    }
  });

  it('downloads private local resumes with credentials and X-Requested-With header', async () => {
    const originalFetch = globalThis.fetch;
    const originalDocument = globalThis.document;
    const originalCreateObjectURL = URL.createObjectURL;
    const originalRevokeObjectURL = URL.revokeObjectURL;

    const calls = [];
    let clickedDownloadName = '';
    globalThis.fetch = async (url, init) => {
      calls.push({ url, init });
      if (url.includes('unauthorized')) {
        return new Response(
          JSON.stringify({
            success: false,
            error: { code: 'UNAUTHORIZED', message: 'Authentication required.' },
          }),
          { status: 401, headers: { 'content-type': 'application/json' } }
        );
      }
      return new Response(Buffer.from('%PDF-1.7\n%dummy'), {
        status: 200,
        headers: {
          'content-type': 'application/pdf',
          'content-disposition': 'attachment; filename="dummy_resume.pdf"',
        },
      });
    };

    const fakeLink = {
      href: '',
      download: '',
      click() {
        clickedDownloadName = this.download;
      },
      remove() {},
    };
    globalThis.document = {
      createElement: () => fakeLink,
      body: { appendChild() {} },
    };
    URL.createObjectURL = () => 'blob:mock-resume-url';
    URL.revokeObjectURL = () => {};

    try {
      await downloadCandidateResumeFile(
        '/api/admin/candidates/cand_1/resume?download=stream',
        'fallback.pdf'
      );
      assert.equal(calls.length, 1);
      assert.equal(calls[0].init.credentials, 'include');
      assert.equal(calls[0].init.headers['X-Requested-With'], 'XMLHttpRequest');
      assert.equal(clickedDownloadName, 'dummy_resume.pdf');

      await assert.rejects(
        () => downloadCandidateResumeFile('/api/admin/candidates/unauthorized/resume'),
        (err) => err.status === 401 && err.code === 'UNAUTHORIZED'
      );
    } finally {
      globalThis.fetch = originalFetch;
      globalThis.document = originalDocument;
      URL.createObjectURL = originalCreateObjectURL;
      URL.revokeObjectURL = originalRevokeObjectURL;
    }
  });
});
