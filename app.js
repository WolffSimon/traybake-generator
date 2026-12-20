/*
 * The traybake generator's page: shows a post, keeps the last 50 for the
 * Back button, and puts the current post's code in the address so it can
 * be shared.
 */
(function () {
  "use strict";

  const grammar = window.TRAYBAKE_GRAMMAR;
  const T = window.Traybake;
  const $ = (id) => document.getElementById(id);
  const HISTORY_LIMIT = 50;

  let previous = [];
  let current = null;

  function postAddress(post) {
    const url = new URL(window.location.href);
    url.searchParams.set("p", post.code);
    return url;
  }

  function show(seed) {
    current = T.generate(grammar, seed);
    $("q").textContent = current.question;
    $("bait").textContent = current.bait;
    $("spon").textContent = current.sponsor ? "Sponsored \u00b7 " + current.sponsor : "";
    $("likes").textContent = "\ud83d\udc4d\u2764\ufe0f " + T.formatCount(current.likes);
    $("talk").textContent = T.formatCount(current.comments) + " comments \u00b7 " + T.formatCount(current.shares) + " shares";
    $("back").disabled = previous.length === 0;
    $("msg").textContent = "";
    try {
      window.history.replaceState(null, "", postAddress(current));
    } catch (e) {
      // Some browsers refuse to change the address of a page opened from a file.
    }
  }

  async function copy(text, done) {
    try {
      await navigator.clipboard.writeText(text);
      $("msg").textContent = done;
    } catch (e) {
      $("msg").textContent = "Copy didn't work here. Select the text to copy it.";
    }
  }

  $("go").addEventListener("click", function () {
    if (current) previous.push(current.seed);
    if (previous.length > HISTORY_LIMIT) previous.shift();
    show(T.randomSeed());
  });

  $("back").addEventListener("click", function () {
    if (previous.length) show(previous.pop());
  });

  $("copy").addEventListener("click", function () {
    copy(T.toText(current), "Copied.");
  });

  $("link").addEventListener("click", function () {
    copy(postAddress(current).href, "Link copied.");
  });

  const shared = T.decodeSeed(new URLSearchParams(window.location.search).get("p") || "");
  show(shared === null ? T.randomSeed() : shared);
})();
