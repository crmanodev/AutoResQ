import { describe, expect, it } from "vitest";
import { calculateProfileCompletion } from "../src/lib/profileCompletion";

describe("calculateProfileCompletion", () => {
  it("calculates completed required fields", () => {
    expect(calculateProfileCompletion({ name: "Shop", owner: "", phone: "123" }, ["name", "owner", "phone"])).toBe(67);
  });
});
