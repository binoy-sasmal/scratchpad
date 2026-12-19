// node test.js
const assert = require('node:assert');
const { padName, merge } = require('./pad.js');

assert.equal(padName(''), 'main');
assert.equal(padName('#Work'), 'work');
assert.equal(padName('#a/b.c$d[e]'), 'a-b-c-d-e-');
assert.equal(padName('#my%20notes'), 'my-notes');
assert.equal(padName('#%E0%A4%A8%E0%A5%8B%E0%A4%9F'), 'नोट');
assert.equal(padName('#100%'), '100-');
assert.equal(padName('#' + 'x'.repeat(100)).length, 64);

assert.equal(merge('a', 'a', 'b'), 'b');       // changed elsewhere
assert.equal(merge('a', 'b', 'a'), 'b');       // changed here
assert.equal(merge('a', 'a', ''), '');         // cleared elsewhere stays cleared
assert.equal(merge('a', '', 'a'), '');         // cleared here stays cleared
assert.equal(merge('a', 'b', 'b'), 'b');       // same change on both
const both = merge('a', 'here 🙂', 'there');   // conflict keeps both
assert.ok(both.includes('here 🙂') && both.includes('there'));

console.log('ok');
