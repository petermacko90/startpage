import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach, beforeEach, vi } from "vitest";
import { mockBrowserStorage, resetBrowserStorage } from "./mocks/storageMock";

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
  bookmarks: {
    getTree: vi.fn().mockResolvedValue([]),
  },
  storage: mockBrowserStorage,
});

beforeEach(() => {
  resetBrowserStorage();
});

afterEach(() => {
  cleanup();
});
