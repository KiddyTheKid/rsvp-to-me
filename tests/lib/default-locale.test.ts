import { describe, it, expect, vi, beforeEach } from "vitest";

const { getSystemConfigMap } = vi.hoisted(() => ({ getSystemConfigMap: vi.fn() }));

vi.mock("@/lib/config", () => ({ getSystemConfigMap }));

// React.cache passes through in the unit test environment (no request deduplication needed).
vi.mock("react", async (importOriginal) => {
  const actual = await importOriginal<typeof import("react")>();
  return { ...actual, cache: (fn: unknown) => fn };
});

import { getDefaultLocale } from "@/i18n/default-locale";

describe("i18n/default-locale", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("uses the administrator-selected locale", async () => {
    getSystemConfigMap.mockResolvedValue({ default_locale: "es-ES" });
    expect(await getDefaultLocale()).toBe("es-ES");
  });

  it("falls back to English when no default is configured", async () => {
    getSystemConfigMap.mockResolvedValue({});
    expect(await getDefaultLocale()).toBe("en-US");
  });

  it("falls back to English for an unsupported stored value", async () => {
    getSystemConfigMap.mockResolvedValue({ default_locale: "xx-XX" });
    expect(await getDefaultLocale()).toBe("en-US");
  });

  it("falls back to English when the stored configuration cannot be read", async () => {
    getSystemConfigMap.mockRejectedValue(new Error("database unavailable"));
    expect(await getDefaultLocale()).toBe("en-US");
  });
});
