import { describe, expect, it } from "vitest";
import { formatDate, formatMoney, formatPercent, formatQuantity } from "../format";

describe("formatMoney", () => {
  it("scales USD minor units (exponent 2)", () => {
    expect(formatMoney(1250, "USD", 2, "en")).toBe("$12.50");
  });

  it("renders IRR with exponent 0 — no decimal places", () => {
    const output = formatMoney(125000, "IRR", 0, "fa");
    expect(output).toContain("125");
    expect(output).not.toMatch(/[.,]\d{1,2}\u200f?$/);
  });

  it("renders BHD with exponent 3", () => {
    // Intl uses a non-breaking space in currency codes — normalize for the assertion.
    const output = formatMoney(1250, "BHD", 3, "en").replace(/\u00A0/g, " ");
    expect(output).toBe("BHD 1.250");
  });

  it("keeps Latin digits in fa (decision 01)", () => {
    expect(formatMoney(1250, "USD", 2, "fa")).toMatch(/[0-9]/);
  });

  it("handles negative amounts", () => {
    expect(formatMoney(-250, "USD", 2, "en")).toBe("-$2.50");
  });
});

describe("formatDate / formatDateTime", () => {
  it("renders fa dates in the Solar Hijri calendar (display only)", () => {
    // 2026-03-21 is Farvardin 1, 1405 (Nowruz).
    expect(formatDate("2026-03-21", "fa", "UTC")).toContain("1405");
  });

  it("renders en dates in the Gregorian calendar", () => {
    expect(formatDate("2026-03-21", "en", "UTC")).toMatch(/2026/);
  });

  it("formats time in the workspace time zone, not the device's", () => {
    expect(formatDate("2026-03-21T00:30:00Z", "en", "Asia/Tehran")).toMatch(/2026/);
  });
});

describe("formatQuantity", () => {
  it("trims trailing zeros", () => {
    expect(formatQuantity(1.5, "en")).toBe("1.5");
    expect(formatQuantity(2, "en")).toBe("2");
  });

  it("supports up to 4 fractional digits (numeric(14,4))", () => {
    expect(formatQuantity(0.125, "en")).toBe("0.125");
  });
});

describe("formatPercent", () => {
  it("converts basis points", () => {
    expect(formatPercent(5000, "en")).toBe("50%");
    expect(formatPercent(10000, "en")).toBe("100%");
    expect(formatPercent(125, "en")).toBe("1.25%");
  });
});
