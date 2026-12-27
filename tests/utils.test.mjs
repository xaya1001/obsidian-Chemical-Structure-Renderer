import assert from 'node:assert/strict';
import test from 'node:test';
import {
  ImageCache, imageDataUrl, normalizeWidth, parseStructureLine, renderBody, renderUrl, splitCaption,
} from '../src/utils.ts';

test('only the first :: separates a caption from a structure', () => {
  assert.deepEqual(parseStructureLine(' CC#N '), { smiles: 'CC#N', caption: '' });
  assert.deepEqual(parseStructureLine('CCO ::  '), { smiles: 'CCO', caption: '' });
  const smiles = '*C(*)CC(*)CC(*)* |$;;Pol_p;;;Q_e;;;star_e;M_p$|';
  assert.deepEqual(parseStructureLine(` ${smiles} :: 2 :: Polymer\r`), {
    smiles, caption: '2 :: Polymer',
  });
});

test('standalone captions and captions with an empty side stay bold', () => {
  for (const caption of ['92', '1a', 'Compound 1', ': Aspirin: acid', '1a：  ']) {
    assert.deepEqual(splitCaption(caption), { bold: caption, regular: '' });
  }
});

test('the first colon and the name keep their original text in regular weight', () => {
  assert.deepEqual(splitCaption('92: Aspirin'), { bold: '92', regular: ': Aspirin' });
  assert.deepEqual(splitCaption('1a：名称: 别名'), { bold: '1a', regular: '：名称: 别名' });
});

test('image data URLs use the correct MIME type for each format', () => {
  assert.equal(imageDataUrl('image/svg;base64', 'PHN2Zy8+'), 'data:image/svg+xml;base64,PHN2Zy8+');
  assert.equal(imageDataUrl('image/png;base64', 'iVBORw=='), 'data:image/png;base64,iVBORw==');
});

test('render URL preserves server paths and removes trailing slashes', () => {
  assert.equal(renderUrl('https://example.com/'), 'https://example.com/v2/indigo/render');
  assert.equal(renderUrl(' https://example.com/api/// '), 'https://example.com/api/v2/indigo/render');
});

test('width accepts only positive whole pixels', () => {
  assert.equal(normalizeWidth(' 00420 '), '420');
  assert.equal(normalizeWidth('1'), '1');
  for (const value of ['', ' ', '0', '-2', '1.5', '2e3', '20px', '9007199254740992', null, [42]]) {
    assert.equal(normalizeWidth(value), '300');
  }
});

const svg = 'image/svg;base64';
const png = 'image/png;base64';

test('Indigo receives the same bond length for different structures and formats', () => {
  for (const [line, format] of [['CC#N :: 91', svg], ['CC(=O)Oc1ccccc1C(=O)O :: 92: Aspirin', png]]) {
    const { smiles } = parseStructureLine(line);
    const body = JSON.parse(renderBody(smiles, format));
    assert.equal(body.struct, smiles);
    assert.equal(body.output_format, format);
    assert.equal(body.options['render-bond-length'], 37);
  }
});

test('concurrent renders share a request only for the same server, format and SMILES', async () => {
  const cache = new ImageCache();
  let calls = 0;
  const load = async () => String(++calls);
  const first = cache.getOrLoad(renderUrl('https://a/'), svg, 'CC', load);
  const second = cache.getOrLoad(renderUrl('https://a'), svg, 'CC', load);
  assert.deepEqual(await Promise.all([first, second]), ['1', '1']);
  assert.equal(await cache.getOrLoad(renderUrl('https://a'), png, 'CC', load), '2');
  assert.equal(await cache.getOrLoad(renderUrl('https://b'), svg, 'CC', load), '3');
  assert.equal(await cache.getOrLoad(renderUrl('https://a'), svg, 'CO', load), '4');
});

test('the 201st image evicts the least recently used entry', async () => {
  const cache = new ImageCache();
  let calls = 0;
  const get = i => cache.getOrLoad('url', svg, String(i), async () => String(++calls));
  for (let i = 0; i < 200; i++) await get(i);
  assert.equal(await get(0), '1');
  await get(200);
  assert.equal(await get(0), '1');
  assert.equal(await get(1), '202');
});

test('failed renders can be retried', async () => {
  const cache = new ImageCache();
  const failure = new Error('network');
  await assert.rejects(cache.getOrLoad('url', svg, 'CC', async () => { throw failure; }), failure);
  assert.equal(await cache.getOrLoad('url', svg, 'CC', async () => 'image'), 'image');
});
