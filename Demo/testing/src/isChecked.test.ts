import { test, expect } from "vitest";
import { isChecked } from "./CheckList";

test("should return true where in isChecked", () => {
  const result = isChecked([1, 2, 3], 2);
  expect(result).toBe(true);
});
