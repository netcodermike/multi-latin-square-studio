import {test} from 'node:test';
import {app} from './app.mjs';

test(app.title, () => app.check());

import assert from 'node:assert/strict';
import { square, validate } from './app.mjs';

test('validator pinpoints all copies of a repeated symbol and rejects sparse arrays', () => {
  const grid = square(3);
  grid[0][1][0] = grid[0][0][0];
  const report = validate(grid);
  assert.equal(report.valid, false);
  assert.deepEqual(report.repeats[0], {axis:'Row', index:0, symbol:0, positions:[0, 1]});
  assert.ok(report.repeats.some(repeat => repeat.axis === 'Column'));
  delete grid[1][1][0];
  assert.throws(() => validate(grid), RangeError);
});
