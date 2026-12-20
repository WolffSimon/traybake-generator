"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const T = require("../engine.js");

test("the same seed gives the same numbers", () => {
  const a = T.createRng(42);
  const b = T.createRng(42);
  for (let i = 0; i < 100; i++) assert.equal(a(), b());
});

test("post codes round-trip", () => {
  for (const seed of [0, 1, 35, 36, 123456789, 4294967295]) {
    assert.equal(T.decodeSeed(T.encodeSeed(seed)), seed);
  }
  assert.equal(T.decodeSeed(""), null);
  assert.equal(T.decodeSeed("not a code!"), null);
  assert.equal(T.decodeSeed("zzzzzzz"), null);
});

test("weights change the odds", () => {
  const rng = T.createRng(7);
  const options = [{ w: 3, v: "a" }, "b"];
  let a = 0;
  const n = 20000;
  for (let i = 0; i < n; i++) if (T.choose(options, rng) === "a") a++;
  assert.ok(Math.abs(a / n - 0.75) < 0.02, `got ${a / n}`);
});

test("lists stay between their minimum and maximum", () => {
  const grammar = {
    post: { question: "LIST", bait: "X" },
    lists: { LIST: { item: "X", min: 2, max: 5, more: 0.9, separator: ", ", lastSeparator: " and " } },
    rules: { X: ["x"] }
  };
  for (let seed = 0; seed < 500; seed++) {
    const items = T.generate(grammar, seed).question.split(/, | and /);
    assert.ok(items.length >= 2 && items.length <= 5, `got ${items.length}`);
  }
});

test("validate reports unknown and unused rules", () => {
  const grammar = {
    post: { question: "A", bait: "B" },
    rules: { A: [["MISSING"]], B: ["b"], D: ["d"] }
  };
  const problems = T.validate(grammar);
  assert.ok(problems.some((p) => p.includes("uses MISSING")));
  assert.ok(problems.some((p) => p.includes("D is never used")));
});

test("counts are shortened to thousands", () => {
  assert.equal(T.formatCount(999), "999");
  assert.equal(T.formatCount(1000), "1K");
  assert.equal(T.formatCount(12345), "12.3K");
});
