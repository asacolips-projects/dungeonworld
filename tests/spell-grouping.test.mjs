import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DwUtility } from '../src/module/utility.js';

const spell = (name, level) => ({ name, system: { spellLevel: level } });

test('groups spells under the standard Dungeon World spell levels', () => {
  const spells = [
    spell('Light', 0),
    spell('Magic Missile', 1),
    spell('Fireball', 3)
  ];

  const groups = DwUtility.groupSpellsByLevel(spells);

  assert.deepEqual(Object.keys(groups).map(Number), [0, 1, 3, 5, 7, 9]);
  assert.deepEqual(groups[0].map(s => s.name), ['Light']);
  assert.deepEqual(groups[1].map(s => s.name), ['Magic Missile']);
  assert.deepEqual(groups[3].map(s => s.name), ['Fireball']);
  assert.deepEqual(groups[5], []);
});

test('a spell with a non-standard level (e.g. 2) gets its own group instead of crashing', () => {
  const groups = DwUtility.groupSpellsByLevel([spell('User Edited Spell', 2)]);

  assert.deepEqual(groups[2].map(s => s.name), ['User Edited Spell']);
  assert.deepEqual(Object.keys(groups).map(Number), [0, 1, 2, 3, 5, 7, 9]);
});

test('spells without a spellLevel are ignored', () => {
  const groups = DwUtility.groupSpellsByLevel([{ name: 'Broken', system: {} }]);

  assert.deepEqual(Object.values(groups).flat(), []);
});
