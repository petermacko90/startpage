import { describe, expect, it } from "vitest";
import { formatUrl } from "./formatUrl";

describe("formatUrl", () => {
  it("should keep URL starting with https/http as is", () => {
    expect(formatUrl("https://youtube.com")).toBe("https://youtube.com");
    expect(formatUrl("http://youtube.com")).toBe("http://youtube.com");
    expect(formatUrl("https://www.youtube.com")).toBe(
      "https://www.youtube.com",
    );
  });

  it("should keep browser pages as is", () => {
    expect(formatUrl("about:config")).toBe("about:config");
    expect(formatUrl("brave://settings/")).toBe("brave://settings/");
  });

  it("should prefix localhost with http", () => {
    expect(formatUrl("localhost:5173")).toBe("http://localhost:5173");
    expect(formatUrl("localhost")).toBe("http://localhost");
    expect(formatUrl("127.0.0.1")).toBe("http://127.0.0.1");
  });

  it("should prefix others with https", () => {
    expect(formatUrl("youtube.com")).toBe("https://youtube.com");
    expect(formatUrl("www.youtube.com")).toBe("https://www.youtube.com");
  });
});
