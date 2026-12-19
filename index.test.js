const test = require('node:test');
const assert = require('node:assert/strict');
const addition = require('./index.js');

test('Addition de deux nombres', () => {
    assert.equal(addition(5, 3), 8);
});