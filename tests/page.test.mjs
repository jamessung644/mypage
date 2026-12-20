import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';

const root = new URL('../', import.meta.url);
const html = readFileSync(new URL('index.html', root), 'utf8');
const count = (pattern) => [...html.matchAll(pattern)].length;

test('project filter counts match the project list', () => {
  for (const [, category, total] of html.matchAll(/href="#projects\/(\w+)">.*?<span>(\d+)<\/span><\/a>/g)) {
    assert.equal(count(new RegExp(`data-c="${category}"`, 'g')), Number(total), category);
  }
  assert.equal(count(/class="item"/g), 10);
});

test('the award list holds all 13 awards', () => {
  assert.equal(count(/<li class="aw">/g), 13);
});

test('every Korean string has an English pair without Korean', () => {
  assert.equal(count(/class="ko"/g), count(/class="en"/g));
  for (const [, text] of html.matchAll(/<span class="en">(.*?)<\/span>/g)) assert.doesNotMatch(text, /[가-힣]/);
});

test('local files used by the page exist', () => {
  for (const [, path] of html.matchAll(/(?:src|href)="((?:Img|video|style|script)[^"?]*)/g)) {
    assert.ok(existsSync(new URL(path, root)), path);
  }
});
