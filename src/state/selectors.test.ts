import { describe, expect, it } from "vitest";
import type { State } from "./models";
import {
  selectCategoriesCount,
  selectCategory,
  selectLink,
  selectLinks,
} from "./selectors";

describe("selectors", () => {
  const state: State = {
    categories: [
      {
        customIconId: null,
        emoji: null,
        id: "123",
        links: [
          {
            customIconId: null,
            emoji: null,
            id: "321",
            order: 0,
            title: "Link 1",
            url: "https://abc.com",
          },
          {
            customIconId: null,
            emoji: null,
            id: "654",
            order: 1,
            title: "Link 2",
            url: "https://def.com",
          },
        ],
        order: 0,
        title: "Test 1",
      },
      {
        customIconId: null,
        emoji: null,
        id: "456",
        links: [],
        order: 1,
        title: "Test 2",
      },
    ],
  };

  it("selectCategoriesCount should return 0 if there are no categories", () => {
    const state: State = {
      categories: [],
    };

    expect(selectCategoriesCount(state)).toBe(0);
  });

  it("selectCategoriesCount should return correct categories count", () => {
    expect(selectCategoriesCount(state)).toBe(2);
  });

  it("selectCategory should select correct category", () => {
    expect(selectCategory(state)("456")).toStrictEqual({
      customIconId: null,
      emoji: null,
      id: "456",
      links: [],
      order: 1,
      title: "Test 2",
    });
  });

  it("selectLinks should select links of selected category", () => {
    expect(selectLinks(state)("123")).toStrictEqual([
      {
        customIconId: null,
        emoji: null,
        id: "321",
        order: 0,
        title: "Link 1",
        url: "https://abc.com",
      },
      {
        customIconId: null,
        emoji: null,
        id: "654",
        order: 1,
        title: "Link 2",
        url: "https://def.com",
      },
    ]);
  });

  it("selectLink should select a link of selected category", () => {
    expect(selectLink(state)("123", "654")).toStrictEqual({
      customIconId: null,
      emoji: null,
      id: "654",
      order: 1,
      title: "Link 2",
      url: "https://def.com",
    });
  });
});
