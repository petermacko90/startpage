import "@testing-library/jest-dom/vitest";
import { vi } from "vitest";

vi.stubGlobal("browser", {
  i18n: {
    getMessage: vi.fn(
      (key: string, substitutions?: string | (string | number)[]) => {
        if (!substitutions) return key;
        const list = Array.isArray(substitutions)
          ? substitutions
          : [substitutions];
        return `${key}:${list.join(",")}`;
      },
    ),
  },
});
