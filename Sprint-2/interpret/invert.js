// Let's define how invert should work

// Given an object
// When invert is passed this object
// Then it should swap the keys and values in the object

// E.g. invert({x : 10, y : 20}), target output: {"10": "x", "20": "y"}

function invert(obj) {
  const invertedObj = {};

  for (const [key, value] of Object.entries(obj)) {
    invertedObj[value] = key;
  }

  return invertedObj;
}

// a) What is the current return value when invert is called with { a : 1 }
// { key: 1 }
// b) What is the current return value when invert is called with { a: 1, b: 2 }
//{ key: 2 }
// c) What is the target return value when invert is called with {a : 1, b: 2}
// {"1" : "a", "2" : "b"}
// c) What does Object.entries return? Why is it needed in this program?
// Object.entries returns an array of key-value pairs from an object. It is needed to access both the key and value of each entry so that they can be swapped.
// d) Explain why the current return value is different from the target output
// There are 2 errors: 1. invertedobj.key represents the value of a key literally named as "key". 2. the current program doesn't swap the key and the value at all.
// e) Fix the implementation of invert (and write tests to prove it's fixed!)
const assert = require("node:assert");

assert.deepStrictEqual(invert({}), {});
assert.deepStrictEqual(invert({ a: 1, b: 2 }), { 1: "a", 2: "b" });
