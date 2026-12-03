const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const shared = require("../shared.js");

const { parseNumber, words, CODES, SUPPORTED_LANGS, getCurrencyName, normalizeLang } = shared;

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

// 3. CODES & Intl.DisplayNames integrity
assert.equal(CODES.length, 48);
assert.ok(CODES.includes("VND"));
assert.ok(CODES.includes("USD"));
CODES.forEach((code) => {
  assert.match(code, /^[A-Z]{3}$/);
  assert.ok(getCurrencyName(code, "vi").length > 0);
  assert.ok(getCurrencyName(code, "en").length > 0);
});
assert.notEqual(getCurrencyName("USD", "ja"), "USD");

// 4. normalizeLang & locales JSON parity
assert.equal(normalizeLang("en"), "en");
assert.equal(normalizeLang("vi"), "vi");
assert.equal(normalizeLang("fr"), "vi");

const baseLoc = JSON.parse(fs.readFileSync(path.join(__dirname, "../locales/vi.json"), "utf8"));
SUPPORTED_LANGS.forEach(({ code }) => {
  const loc = JSON.parse(fs.readFileSync(path.join(__dirname, `../locales/${code}.json`), "utf8"));
  ["popup", "content", "welcome"].forEach((section) => {
    assert.deepEqual(
      Object.keys(loc[section]).sort(),
      Object.keys(baseLoc[section]).sort(),
      `Locale ${code}.json section "${section}" keys mismatch with vi.json`
    );
  });
});

console.log("All shared.js and locales tests passed!");
