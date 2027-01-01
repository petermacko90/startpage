import { vi } from "vitest";

export type StorageChanges = Record<
  string,
  { oldValue?: unknown; newValue?: unknown }
>;
export type StorageListener = (
  changes: StorageChanges,
  areaName: string,
) => void;

const listeners = new Set<StorageListener>();
let mockStore: Record<string, unknown> = {};

export const mockBrowserStorage = {
  local: {
    get: vi.fn(
      async (keys?: string | string[] | Record<string, unknown> | null) => {
        if (!keys) return { ...mockStore };

        if (typeof keys === "string") {
          return keys in mockStore ? { [keys]: mockStore[keys] } : {};
        }

        if (Array.isArray(keys)) {
          return Object.fromEntries(
            keys.filter((k) => k in mockStore).map((k) => [k, mockStore[k]]),
          );
        }

        return Object.fromEntries(
          Object.entries(keys).map(([k, defaultVal]) => [
            k,
            k in mockStore ? mockStore[k] : defaultVal,
          ]),
        );
      },
    ),
    set: vi.fn(async (items: Record<string, unknown>) => {
      const changes: StorageChanges = {};

      for (const [key, newValue] of Object.entries(items)) {
        changes[key] = { oldValue: mockStore[key], newValue };
        mockStore[key] = newValue;
      }

      listeners.forEach((fn) => fn(changes, "local"));
    }),
    remove: vi.fn(async (keys: string | string[]) => {
      const keyList = Array.isArray(keys) ? keys : [keys];
      const changes: StorageChanges = {};

      for (const key of keyList) {
        if (key in mockStore) {
          changes[key] = { oldValue: mockStore[key], newValue: undefined };
          delete mockStore[key];
        }
      }

      listeners.forEach((fn) => fn(changes, "local"));
    }),
  },
  onChanged: {
    addListener: vi.fn((fn: StorageListener) => listeners.add(fn)),
    removeListener: vi.fn((fn: StorageListener) => listeners.delete(fn)),
    hasListener: vi.fn((fn: StorageListener) => listeners.has(fn)),
  },
};

export function seedBrowserStorage(initialData: Record<string, unknown>) {
  mockStore = { ...initialData };
}

export function resetBrowserStorage() {
  mockStore = {};
  listeners.clear();
}

export function emitStorageChange(changes: StorageChanges, areaName = "local") {
  listeners.forEach((fn) => fn(changes, areaName));
}
