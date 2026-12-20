/*
 * The traybake generator's engine: expands the grammar into posts.
 *
 * Every post comes from a 32-bit seed, so the same seed always gives the
 * same post. The page puts the seed in its address (?p=...) so a post can
 * be shared, and the command line accepts it with --seed.
 *
 * This file works in the browser (it sets window.Traybake) and in Node
 * (it exports the same functions).
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.Traybake = factory();
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  const MAX_DEPTH = 40;

  // Mulberry32: a small, fast, seedable random number generator.
  function createRng(seed) {
    let a = seed >>> 0;
    return function () {
      a = (a + 0x6d2b79f5) >>> 0;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function randomSeed() {
    return Math.floor(Math.random() * 4294967296) >>> 0;
  }

  function encodeSeed(seed) {
    return (seed >>> 0).toString(36);
  }

  function decodeSeed(code) {
    if (typeof code !== "string" || !/^[0-9a-z]{1,7}$/i.test(code)) return null;
    const n = parseInt(code, 36);
    return Number.isFinite(n) && n <= 4294967295 ? n >>> 0 : null;
  }

  const isWeighted = (o) => o !== null && typeof o === "object" && !Array.isArray(o);
  const weightOf = (o) => (isWeighted(o) ? o.w : 1);
  const valueOf = (o) => (isWeighted(o) ? o.v : o);

  function choose(options, rng) {
    let total = 0;
    for (const o of options) total += weightOf(o);
    let r = rng() * total;
    for (const o of options) {
      r -= weightOf(o);
      if (r < 0) return valueOf(o);
    }
    return valueOf(options[options.length - 1]);
  }

  function createExpander(grammar, rng) {
    const rules = grammar.rules || {};
    const lists = grammar.lists || {};

    function expandList(spec, depth) {
      const items = [];
      while (items.length < spec.min) items.push(expand(spec.item, depth + 1));
      while (items.length < spec.max && rng() < spec.more) items.unshift(expand(spec.item, depth + 1));
      if (items.length === 1) return items[0];
      return items.slice(0, -1).join(spec.separator) + spec.lastSeparator + items[items.length - 1];
    }

    function expand(symbol, depth) {
      depth = depth || 0;
      if (depth > MAX_DEPTH) throw new Error("Grammar nests too deeply at " + symbol);
      if (Object.prototype.hasOwnProperty.call(lists, symbol)) return expandList(lists[symbol], depth);
      if (!Object.prototype.hasOwnProperty.call(rules, symbol)) return symbol;
      const choice = choose(rules[symbol], rng);
      if (typeof choice === "string") return choice;
      return choice.map((piece) => expand(piece, depth + 1)).join("");
    }

    return expand;
  }

  function generate(grammar, seed) {
    if (seed === undefined || seed === null) seed = randomSeed();
    seed = seed >>> 0;
    const rng = createRng(seed);
    const expand = createExpander(grammar, rng);
    const parts = grammar.post;
    const post = {
      seed: seed,
      code: encodeSeed(seed),
      question: expand(parts.question),
      bait: expand(parts.bait),
      sponsor: parts.sponsor ? expand(parts.sponsor) : ""
    };
    // Cubing the random number gives a few viral posts and many modest ones.
    post.likes = Math.floor(200 + rng() ** 3 * 48000);
    post.comments = Math.floor(40 + rng() ** 3 * 9000);
    post.shares = Math.floor(30 + rng() ** 3 * 20000);
    return post;
  }

  function formatCount(n) {
    return n >= 1000 ? (n / 1000).toFixed(1).replace(/\.0$/, "") + "K" : String(n);
  }

  function toText(post, options) {
    const label = options && options.label;
    const sponsor = post.sponsor ? (label ? "Sponsored \u00b7 " : "") + post.sponsor : "";
    return [post.question, post.bait, sponsor].filter(Boolean).join("\n");
  }

  // Lists the problems in a grammar: unknown rule names, unused rules,
  // bad weights and bad list settings. An empty list means all is well.
  function validate(grammar) {
    const problems = [];
    const rules = grammar.rules || {};
    const lists = grammar.lists || {};
    const known = (name) =>
      Object.prototype.hasOwnProperty.call(rules, name) || Object.prototype.hasOwnProperty.call(lists, name);
    const looksLikeRule = (s) => /^[A-Z][A-Z0-9_]*$/.test(s) && s.length > 1;
    const reached = new Set();

    function visit(name) {
      if (reached.has(name)) return;
      reached.add(name);
      if (Object.prototype.hasOwnProperty.call(lists, name)) {
        const spec = lists[name];
        if (!known(spec.item)) problems.push(`List ${name} uses unknown rule ${spec.item}`);
        if (!(spec.min >= 1 && spec.max >= spec.min)) problems.push(`List ${name} needs 1 <= min <= max`);
        if (!(spec.more >= 0 && spec.more < 1)) problems.push(`List ${name} needs 0 <= more < 1`);
        if (known(spec.item)) visit(spec.item);
        return;
      }
      const options = rules[name];
      if (!Array.isArray(options) || options.length === 0) {
        problems.push(`Rule ${name} has no alternatives`);
        return;
      }
      for (const o of options) {
        if (isWeighted(o) && !(typeof o.w === "number" && o.w > 0)) problems.push(`Rule ${name} has a weight that is not a positive number`);
        const v = valueOf(o);
        if (typeof v === "string") continue;
        if (!Array.isArray(v)) {
          problems.push(`Rule ${name} has an alternative that is neither text nor a sequence`);
          continue;
        }
        for (const piece of v) {
          if (typeof piece !== "string") problems.push(`Rule ${name} has a piece that is not text`);
          else if (known(piece)) visit(piece);
          else if (looksLikeRule(piece)) problems.push(`Rule ${name} uses ${piece}, which is not a rule`);
        }
      }
    }

    const parts = grammar.post || {};
    for (const part of ["question", "bait"]) {
      if (!parts[part]) problems.push(`post.${part} is missing`);
    }
    for (const part of Object.keys(parts)) {
      if (!known(parts[part])) problems.push(`post.${part} names unknown rule ${parts[part]}`);
      else visit(parts[part]);
    }
    for (const name of Object.keys(rules).concat(Object.keys(lists))) {
      if (!reached.has(name)) problems.push(`Rule ${name} is never used`);
    }
    return problems;
  }

  return { createRng, randomSeed, encodeSeed, decodeSeed, choose, createExpander, generate, formatCount, toText, validate };
});
