import { describe, expect, it } from "vitest";
import { isValidUrl } from "./isValidUrl";

describe("isValidUrl", () => {
  it("should return false if input does not parse as valid URL", () => {
    expect(isValidUrl("")).toBe(false);
    expect(isValidUrl("test")).toBe(false);
  });

  it("should return true if input parses as valid URL", () => {
    expect(isValidUrl("https://youtube.com")).toBe(true);
    expect(isValidUrl("https://www.youtube.com")).toBe(true);
    expect(isValidUrl("http://localhost")).toBe(true);
  });
});
