import { describe, expect, it } from "vitest";
import { searchChats, shortAddress } from "@/lib/max-search";

const list = [
  { id: "a", address: "г Волжский, ул Мира, д 12" },
  { id: "b", address: "г Волжский, ул Мира, д 12а" },
  { id: "c", address: "г Волжский, б-р Профсоюзов, д 2" },
  { id: "d", address: "г Волжский, ул Пушкина, д 120" },
];

describe("house chat search", () => {
  it("finds a house by street and number, exact number first", () => {
    expect(searchChats(list, "мира 12").map((x) => x.id)).toEqual(["a", "b"]);
  });
  it("ignores words like 'улица' and 'дом'", () => {
    expect(searchChats(list, "улица Пушкина дом 120").map((x) => x.id)).toEqual(["d"]);
  });
  it("returns nothing for an unknown street", () => {
    expect(searchChats(list, "Ленина 5")).toEqual([]);
  });
  it("shortens addresses for display", () => {
    expect(shortAddress("г Волжский, ул Мира, д 12а")).toBe("ул. Мира, д. 12а");
  });
});
