import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
const js = await readFile(new URL('../app.js', import.meta.url), 'utf8');
const css = await readFile(new URL('../styles.css', import.meta.url), 'utf8');
test('Flowboard page exposes its primary interface', () => { assert.match(html, /id="board"/); assert.match(html, /id="new-task"/); assert.match(html, /id="task-form"/); });
test('Flowboard JavaScript includes core interactions', () => { assert.match(js, /render/); assert.match(js, /save/); assert.match(js, /showModal/); });
test('Flowboard includes a mobile responsive layout', () => { assert.match(css, /@media/); });
