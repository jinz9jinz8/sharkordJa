import { expect, test } from 'bun:test';
import { sameMessageAuthor } from '../helpers';

test('groups relayed messages only when the plugin and displayed author match', () => {
  const alice = {
    userId: null,
    pluginId: 'bridge',
    authorName: 'Alice',
    authorAvatarUrl: null
  };

  expect(sameMessageAuthor(alice, { ...alice })).toBe(true);
  expect(sameMessageAuthor(alice, { ...alice, authorName: 'Bob' })).toBe(false);
  expect(
    sameMessageAuthor(alice, {
      ...alice,
      authorAvatarUrl: 'https://example.org/a'
    })
  ).toBe(false);
  expect(sameMessageAuthor(alice, { ...alice, pluginId: 'other' })).toBe(false);
});
