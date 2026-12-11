import { describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";

vi.mock("@/lib/auth", () => ({
  getAuthSession: vi.fn().mockResolvedValue(null),
  requireAdminSession: vi.fn().mockResolvedValue(null),
}));

import { GET as getEnquiries, POST as postEnquiry } from "@/app/api/enquiries/route";
import { POST as createProject } from "@/app/api/projects/route";
import { PUT as updateSettings } from "@/app/api/settings/route";
import { POST as uploadImage } from "@/app/api/upload/route";
import { proxy } from "@/proxy";

describe("API Route Security & Validation", () => {
  it("blocks unauthenticated admin reads and mutations with 401", async () => {
    const enqRes = await getEnquiries();
    expect(enqRes.status).toBe(401);

    const projRes = await createProject(
      new Request("http://localhost/api/projects", {
        method: "POST",
        body: JSON.stringify({}),
      })
    );
    expect(projRes.status).toBe(401);

    const setRes = await updateSettings(
      new Request("http://localhost/api/settings", {
        method: "PUT",
        body: JSON.stringify({ settings: [] }),
      })
    );
    expect(setRes.status).toBe(401);

    const uploadRes = await uploadImage(
      new Request("http://localhost/api/upload", { method: "POST" })
    );
    expect(uploadRes.status).toBe(401);
  });

  it("rejects invalid enquiry submissions with 400 before touching DB", async () => {
    const res = await postEnquiry(
      new Request("http://localhost/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: "A",
          email: "not-an-email",
          message: "hi",
        }),
      })
    );
    expect(res.status).toBe(400);
  });

  it("rejects honeypot spam enquiry submissions with 400", async () => {
    const res = await postEnquiry(
      new Request("http://localhost/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: "Spam Bot",
          email: "spam@example.com",
          message: "Automated spam enquiry message here.",
          website: "http://spam.test",
        }),
      })
    );
    expect(res.status).toBe(400);
  });

  it("blocks direct HTTP probes to repository internals via proxy", () => {
    const blockedPaths = [
      "/node_modules/next/package.json",
      "/prisma/schema.prisma",
      "/src/app/page.tsx",
      "/scripts/validate-all.ps1",
      "/adapters/CLAUDE.md",
      "/.env",
      "/package.json",
      "/tsconfig.json",
    ];
    for (const path of blockedPaths) {
      const req = new NextRequest(`http://localhost:3000${path}`);
      const res = proxy(req, {} as never);
      expect(res.status).toBe(404);
    }
  });
});
