const test = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');

test('the skip link points to a focusable main region outside the Tab order', () => {
  const html = readFileSync(join(__dirname, '../web/index.html'), 'utf8');
  const target = html.match(/<a class="skip" href="#([^"]+)"/)[1];
  const main = html.match(/<main\b[^>]*>/)[0];
  assert.ok(main.includes('id="' + target + '"'));
  assert.match(main, /tabindex="-1"/);
});
