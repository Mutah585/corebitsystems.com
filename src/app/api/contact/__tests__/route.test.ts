/** @jest-environment node */
import { POST } from "../route";
import { rateLimiters } from "@/lib/security/rateLimit";
import { Resend } from "resend";

jest.mock("@/lib/security/rateLimit", () => ({
  rateLimiters: { contact: { limit: jest.fn() } },
}));
jest.mock("resend", () => ({ Resend: jest.fn() }));

const fetchOriginal = global.fetch;
const envOriginal = process.env;
const send = jest.fn();
const limit = jest.mocked(rateLimiters!.contact.limit);
const siteverify = jest.fn();

const payload = {
  name: "Test Visitor",
  email: "visitor@example.invalid",
  message: "A legitimate enquiry with a reference to https://example.invalid.",
  formLocale: "bg",
  turnstileToken: "test-token",
};

function submit() {
  return POST(new Request("http://localhost/api/contact", {
    method: "POST",
    body: JSON.stringify(payload),
  }));
}

beforeEach(() => {
  jest.resetAllMocks();
  process.env = {
    ...envOriginal,
    STRAPI_ENABLED: "false",
    RESEND_API_KEY: "test",
    CONTACT_EMAIL_FROM: "sender@example.invalid",
    CONTACT_EMAIL_TO: "inbox@example.invalid",
    TURNSTILE_SECRET_KEY: "test",
  };
  global.fetch = siteverify;
  limit.mockResolvedValue({ success: true, remaining: 4, limit: 5, reset: Date.now() + 10_000, pending: Promise.resolve() });
  siteverify.mockResolvedValue(Response.json({ success: true }));
  jest.mocked(Resend).mockImplementation(() => ({ emails: { send } }) as unknown as Resend);
  send.mockResolvedValue({ data: { id: "test-reference" }, error: null });
});

afterEach(() => {
  global.fetch = fetchOriginal;
  process.env = envOriginal;
});

test("delivers via Resend with Strapi disabled", async () => {
  const response = await submit();
  expect(response.status).toBe(200);
  expect(await response.json()).toEqual({ ok: true });
  expect(siteverify).toHaveBeenCalledWith("https://challenges.cloudflare.com/turnstile/v0/siteverify", expect.anything());
  expect(send).toHaveBeenCalledWith(expect.objectContaining({ replyTo: payload.email, text: expect.stringContaining(payload.message) }));
});

test("never reports success when Resend rejects delivery", async () => {
  send.mockResolvedValue({ data: null, error: { message: "rejected" } });
  expect((await submit()).status).toBe(502);
});

test("blocks invalid or unavailable Turnstile checks before sending", async () => {
  siteverify.mockResolvedValueOnce(Response.json({ success: false })).mockRejectedValueOnce(new Error("offline"));
  expect((await submit()).status).toBe(403);
  expect((await submit()).status).toBe(503);
  expect(send).not.toHaveBeenCalled();
});

test("returns retry time in seconds when Upstash limits the request", async () => {
  limit.mockResolvedValue({ success: false, limit: 5, remaining: 0, reset: Date.now() + 10_000, pending: Promise.resolve() });
  const response = await submit();
  expect(response.status).toBe(429);
  expect(Number(response.headers.get("Retry-After"))).toBeGreaterThan(0);
  expect(Number(response.headers.get("Retry-After"))).toBeLessThanOrEqual(10);
  expect(siteverify).not.toHaveBeenCalled();
});

test("returns an unavailable status when the configured rate limiter times out", async () => {
  limit.mockResolvedValue({ success: true, reason: "timeout", limit: 5, remaining: 0, reset: 0, pending: Promise.resolve() });
  expect((await submit()).status).toBe(503);
  expect(send).not.toHaveBeenCalled();
});
