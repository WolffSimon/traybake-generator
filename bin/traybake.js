#!/usr/bin/env node
"use strict";

const grammar = require("../grammar.js");
const T = require("../engine.js");

const HELP = `The traybake generator

Usage: traybake [options]

  -n, --count N    print N posts (default 1, at most 1000)
  -s, --seed CODE  start from the post with this code (the ?p= value on the page)
      --json       print the posts as JSON
      --check      check the grammar for mistakes and exit
  -h, --help       show this help
`;

function fail(message) {
  process.stderr.write(message + "\n");
  process.exit(2);
}

function parse(argv) {
  const opts = { count: 1, seed: null, json: false, check: false };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "-h" || a === "--help") {
      process.stdout.write(HELP);
      process.exit(0);
    } else if (a === "-n" || a === "--count") {
      const n = Number(argv[++i]);
      if (!Number.isInteger(n) || n < 1 || n > 1000) fail("--count needs a whole number from 1 to 1000");
      opts.count = n;
    } else if (a === "-s" || a === "--seed") {
      const seed = T.decodeSeed(argv[++i] || "");
      if (seed === null) fail("--seed needs a post code such as 1x2y3z");
      opts.seed = seed;
    } else if (a === "--json") {
      opts.json = true;
    } else if (a === "--check") {
      opts.check = true;
    } else {
      fail(`Unknown option ${a}. Try --help.`);
    }
  }
  return opts;
}

const opts = parse(process.argv.slice(2));

if (opts.check) {
  const problems = T.validate(grammar);
  if (problems.length === 0) {
    process.stdout.write("The grammar is in order.\n");
    process.exit(0);
  }
  process.stdout.write(problems.map((p) => "- " + p).join("\n") + "\n");
  process.exit(1);
}

const posts = [];
for (let i = 0; i < opts.count; i++) {
  const seed = opts.seed === null ? T.randomSeed() : (opts.seed + i) >>> 0;
  posts.push(T.generate(grammar, seed));
}

if (opts.json) {
  process.stdout.write(JSON.stringify(opts.count === 1 ? posts[0] : posts, null, 2) + "\n");
} else {
  const blocks = posts.map(
    (p) =>
      T.toText(p, { label: true }) +
      `\n\ud83d\udc4d\u2764\ufe0f ${T.formatCount(p.likes)} \u00b7 ${T.formatCount(p.comments)} comments \u00b7 ${T.formatCount(p.shares)} shares \u00b7 post ${p.code}`
  );
  process.stdout.write(blocks.join("\n\n") + "\n");
}
