"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const grammar = require("../grammar.js");
const T = require("../engine.js");

test("the grammar has no mistakes", () => {
  assert.deepEqual(T.validate(grammar), []);
});

test("film titles and film topics stay in step", () => {
  assert.equal(grammar.rules.MM_TITLE.length, grammar.rules.MM_TOPIC.length);
});

test("2,000 posts come out whole", () => {
  const names = Object.keys(grammar.rules).concat(Object.keys(grammar.lists));
  const leftover = new RegExp("\\b(" + names.join("|") + ")\\b");
  for (let seed = 0; seed < 2000; seed++) {
    const post = T.generate(grammar, seed);
    const text = T.toText(post);
    assert.match(post.question, /^How old were you when you realised that if you took a block of cream cheese, .+, you could make .+\?$/);
    assert.ok(post.bait.length > 0);
    assert.ok(!text.includes("undefined"), `seed ${seed}: ${text}`);
    assert.ok(!leftover.test(text), `seed ${seed} left a rule name: ${text}`);
  }
});

test("a post can be found again from its code", () => {
  const post = T.generate(grammar, 20261220);
  assert.deepEqual(T.generate(grammar, T.decodeSeed(post.code)), post);
});
