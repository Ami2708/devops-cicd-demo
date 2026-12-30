const test = require('node:test');
const assert = require('node:assert/strict');
const addition = require('./index.js');
const soustraction = addition.soustraction;

test('Addition de deux nombres', () => {
    assert.equal(addition(5, 3), 8);
});

test('Soustraction de deux nombres', () => {
    assert.equal(soustraction(5, 3), 2);
});