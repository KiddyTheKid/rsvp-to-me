import { describe, it, expect, vi, beforeEach } from "vitest";
const { getSessionUser, get, getDefaultLocale } = vi.hoisted(() => ({
  getSessionUser: vi.fn(),
  get: vi.fn(),
  getDefaultLocale: vi.fn(),
}));
vi.mock("@/lib/session-user", () => ({ getSessionUser }));
vi.mock("next/headers", () => ({ cookies: async () => ({ get }) }));
vi.mock("@/i18n/default-locale", () => ({ getDefaultLocale }));
import { getRequestLocale } from "@/i18n/server";
describe("request locale precedence", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    getDefaultLocale.mockResolvedValue("de-DE");
  });
  it("uses account preference before conflicting cookie and default", async () => {
    getSessionUser.mockResolvedValue({ preferredLocale: "nl-NL" });
    get.mockReturnValue({ value: "en-US" });
    expect(await getRequestLocale()).toBe("nl-NL");
  });
  it("uses browser preference without account preference", async () => {
    getSessionUser.mockResolvedValue({ preferredLocale: null });
    get.mockReturnValue({ value: "nl-NL" });
    expect(await getRequestLocale()).toBe("nl-NL");
  });
  it("uses the administrator default when there is no account or browser preference", async () => {
    getSessionUser.mockResolvedValue(null);
    get.mockReturnValue(undefined);
    expect(await getRequestLocale()).toBe("de-DE");
  });
  it("uses the administrator default for an invalid cookie and no account", async () => {
    getSessionUser.mockResolvedValue(null);
    get.mockReturnValue({ value: "constructor" });
    expect(await getRequestLocale()).toBe("de-DE");
  });
});
