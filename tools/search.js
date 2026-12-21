// Local search used on help.html. Nothing typed here leaves the page. Also required by the tests.
var econSearch = (function () {
  "use strict";
  var STOP = { a: 1, an: 1, the: 1, i: 1, my: 1, me: 1, to: 1, vs: 1, versus: 1, or: 1, and: 1, is: 1, are: 1, of: 1, "do": 1, does: 1, how: 1, why: 1, "in": 1, it: 1 };
  function norm(s) { return String(s).toLowerCase().replace(/[\u2018\u2019']/g, "").replace(/\bvs\./g, "vs").replace(/\s+/g, " ").trim(); }
  function terms(q) {
    var all = norm(q).split(" ").filter(Boolean);
    var kept = all.filter(function (t) { return !STOP[t]; });
    return kept.length ? kept : all;
  }
  // A word must start where the term starts ("push" finds "pushed", not "unpushed"). Symbols match anywhere.
  function has(hay, term) {
    if (!/^[a-z0-9]/.test(term)) return hay.indexOf(term) !== -1;
    return new RegExp("(^|[^a-z0-9])" + term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).test(hay);
  }
  function all(hay, list) { return list.every(function (t) { return has(hay, t); }); }
  function score(item, q) {
    var nq = norm(q), list = terms(q);
    var lits = (item.l || []).map(norm), names = [item.t].concat(item.a || []).map(norm);
    if (lits.indexOf(nq) !== -1) return 1000;
    if (lits.some(function (l) { return /[^a-z0-9 ]/.test(l) && nq.indexOf(l) !== -1; })) return 950;
    if (names.indexOf(nq) !== -1) return 900;
    if (names.some(function (n) { return all(n, list); })) return 600;
    var head = names.concat(lits).join(" | ");
    if (all(head, list)) return 400;
    if (all(head + " | " + norm(item.s || ""), list)) return 200;
    if (all(head + " | " + norm((item.s || "") + " " + (item.x || "")), list)) return 50;
    return 0;
  }
  function find(index, q) {
    if (!terms(q).length) return [];
    return index.map(function (item, i) { return { item: item, i: i, n: score(item, q) }; })
      .filter(function (r) { return r.n > 0; })
      .sort(function (a, b) { return b.n - a.n || (a.item.w || 0) - (b.item.w || 0) || a.i - b.i; })
      .map(function (r) { return r.item; });
  }
  return { norm: norm, terms: terms, has: has, find: find };
})();
if (typeof module !== "undefined") module.exports = econSearch;
