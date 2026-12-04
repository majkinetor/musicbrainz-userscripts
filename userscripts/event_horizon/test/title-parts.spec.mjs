import { test, expect, loadFunctions } from '../../../dev/test/harness.mjs';

test('title separators inside brackets stay in the title', { tag: '@unit' }, async () => {
  const { heroTitleParts } = await loadFunctions('event_horizon', ['heroTitleRange', 'heroTitleParts']);
  for (const title of ['Post (bonus disc: Extra)', 'Post (bonus disc - Extra)', 'Post [bonus disc: Extra]', 'Post {bonus disc: Extra}', 'Post (bonus [disc: Extra] - live)']) {
    expect(heroTitleParts(title)).toEqual([title]);
  }
  expect(heroTitleParts('Post (bonus disc: Extra): Live')).toEqual(['Post (bonus disc: Extra)', 'Live']);
  expect(heroTitleParts('Post [bonus disc - Extra] — Live')).toEqual(['Post [bonus disc - Extra]', 'Live']);
  expect(heroTitleParts('Post: Live (bonus disc: Extra)')).toEqual(['Post', 'Live (bonus disc: Extra)']);
  for (const separator of [': ', ' - ', ' – ', ' — ', ' − ']) {
    expect(heroTitleParts('Post' + separator + 'Live')).toEqual(['Post', 'Live']);
  }
  expect(heroTitleParts('Post')).toEqual(['Post']);
  expect(heroTitleParts('')).toEqual(['']);
});

test('a dash between two numbers is a range, not a separator', { tag: '@unit' }, async () => {
  const { heroTitleParts } = await loadFunctions('event_horizon', ['heroTitleRange', 'heroTitleParts']);
  for (const title of ['City Limits Volume 1.6 - 1.8', 'Hits 1990 – 1999', 'Part II - IV']) {
    expect(heroTitleParts(title)).toEqual([title]);
  }
  expect(heroTitleParts('Volume 1 - 3: Live')).toEqual(['Volume 1 - 3', 'Live']);
  expect(heroTitleParts('Volume 1 - 3 - Live')).toEqual(['Volume 1 - 3', 'Live']);
  expect(heroTitleParts('Live 1999 - Berlin')).toEqual(['Live 1999', 'Berlin']);
  expect(heroTitleParts('Part I - Intro')).toEqual(['Part I', 'Intro']);
  expect(heroTitleParts('Track 7: 12 Inches')).toEqual(['Track 7', '12 Inches']);
});

test('a subtitle shorter than four characters stays in the title', { tag: '@unit' }, async () => {
  const { heroTitleParts } = await loadFunctions('event_horizon', ['heroTitleRange', 'heroTitleParts']);
  for (const title of ['Hits - EP', 'Mix: B', 'Volume 1 - A2', 'Post - Mix ']) {
    expect(heroTitleParts(title)).toEqual([title]);
  }
  expect(heroTitleParts('Hits - Live')).toEqual(['Hits', 'Live']);
});
