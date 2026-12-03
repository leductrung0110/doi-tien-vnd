const assert = require("node:assert/strict");
const shared = require("../shared.js");

const { parseNumber, words, CURRENCIES, CODES, normalizeLang } = shared;

// 1. parseNumber tests
assert.equal(parseNumber("100"), 100);
assert.equal(parseNumber("1,250.50"), 1250.5);
assert.equal(parseNumber("1.250,50"), 1250.5);
assert.equal(parseNumber("50,000"), 50000);
assert.equal(parseNumber("50.000"), 50000);
assert.equal(parseNumber("50 000"), 50000);
assert.equal(parseNumber("50,5"), 50.5);
assert.equal(parseNumber("1.000.000"), 1000000);
assert.ok(Number.isNaN(parseNumber("")));
assert.ok(Number.isNaN(parseNumber("   ")));

// 2. words tests
assert.equal(words(2500000, "vi"), "≈ 2,5 triệu");
assert.equal(words(1500000000, "vi"), "≈ 1,5 tỷ");
assert.equal(words(500000, "vi"), "");
assert.equal(words(2500000, "en"), "");

// 3. CURRENCIES & CODES integrity
assert.equal(CURRENCIES.length, 48);
assert.equal(CODES.length, CURRENCIES.length);
assert.ok(CODES.includes("VND"));
assert.ok(CODES.includes("USD"));
CURRENCIES.forEach((c) => {
  assert.match(c.code, /^[A-Z]{3}$/);
  assert.ok(c.names.vi && c.names.en, `Missing names for ${c.code}`);
});

// 4. normalizeLang tests
assert.equal(normalizeLang("en", ["vi", "en"]), "en");
assert.equal(normalizeLang("vi", ["vi", "en"]), "vi");
assert.equal(normalizeLang("fr", ["vi", "en"]), "vi");
assert.equal(normalizeLang("ja", ["vi", "en", "ja"]), "ja");

console.log("All shared.js tests passed!");
