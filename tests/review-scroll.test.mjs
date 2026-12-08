import assert from "node:assert/strict";
import { test } from "node:test";
import { wrapReviewScroll } from "../lib/review-scroll.ts";

test("review loop preserves the visible phase across either boundary", () => {
  assert.equal(wrapReviewScroll(210, 100), 110);
  assert.equal(wrapReviewScroll(90, 100), 190);
  assert.equal(wrapReviewScroll(-10, 100), 190);
  assert.equal(wrapReviewScroll(100, 100), 100);
  for (let position = -2500; position < 2500; position += 7.25) {
    const result = wrapReviewScroll(position, 364);
    assert.ok(result >= 364 && result < 728);
    assert.ok(Math.abs((result - position) / 364 - Math.round((result - position) / 364)) < 1e-9);
  }
});
test("review loop tolerates missing geometry during initial render", () => {
  assert.equal(wrapReviewScroll(100, 0), 0);
  assert.equal(wrapReviewScroll(Infinity, 100), 0);
});
