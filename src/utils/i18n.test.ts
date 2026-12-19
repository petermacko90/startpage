import { describe, expect, it, vi } from "vitest";
import { t } from "./i18n";

describe("t", () => {
  it("should forward key and substitutions to browser.i18n.getMessage", () => {
    const getMessageSpy = vi
      .spyOn(browser.i18n, "getMessage")
      .mockReturnValue("2 (between Item 1 and Item 2)");

    const result = t("orderHintBetween", [2, "Item 1", "Item 2"]);

    expect(getMessageSpy).toHaveBeenCalledWith("orderHintBetween", [
      2,
      "Item 1",
      "Item 2",
    ]);

    expect(result).toBe("2 (between Item 1 and Item 2)");
  });
});
