import test from "node:test";
import assert from "node:assert/strict";

import { encodeBase62, decodeBase62 } from "./base62.js";   

test('encodeBase62', () => {
    assert.strictEqual(encodeBase62(0), "0");
    assert.strictEqual(encodeBase62(9), "9");
    assert.strictEqual(encodeBase62(10), "a");
    assert.strictEqual(encodeBase62(36), "A");
    assert.strictEqual(encodeBase62(61), "Z");
    assert.strictEqual(encodeBase62(62), "10");
    assert.strictEqual(encodeBase62(125), "21");
    assert.strictEqual(encodeBase62(125), "21");
    assert.strictEqual(encodeBase62(3844), "100");
    assert.strictEqual(encodeBase62(1000000), "4c92");
});

test('decodeBase62', () => {
    assert.strictEqual(decodeBase62("0"), 0);
    assert.strictEqual(decodeBase62("9"), 9);
    assert.strictEqual(decodeBase62("a"), 10);
    assert.strictEqual(decodeBase62("A"), 36);
    assert.strictEqual(decodeBase62("Z"), 61);
    assert.strictEqual(decodeBase62("10"), 62);
    assert.strictEqual(decodeBase62("21"), 125);
    assert.strictEqual(decodeBase62("100"), 3844);
    assert.strictEqual(decodeBase62("4c92"), 1000000);
});

//Round trip reversibility test
test("Base62 encode-decode should be reversible", () => {
    const testValues = [0, 62,125,1000000];
    for (const value of testValues) {
        assert.strictEqual(decodeBase62(encodeBase62(value)), value);
    }
});

// Invalid encode inputs
test("encodeBase62 should throw for invalid inputs", () => {
    assert.throws(() => encodeBase62(-1), RangeError);
    assert.throws(() => encodeBase62(3.14), RangeError);
    assert.throws(() => encodeBase62(NaN), RangeError);
    assert.throws(() => encodeBase62(Infinity), RangeError);

});

// Invalid decode inputs
test("decodeBase62 should throw for invalid inputs", () => {
    assert.throws(() => decodeBase62(""), TypeError);
    assert.throws(() => decodeBase62("a$b"), Error);
    assert.throws(() => decodeBase62("abc!"), Error);
    assert.throws(() => decodeBase62("ab cd"), RangeError);
    assert.throws(() => decodeBase62(123), TypeError);
});