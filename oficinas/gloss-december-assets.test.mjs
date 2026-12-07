import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

test('Gloss 12/12: imagem oficial WebP permanece original, íntegra e registrada', () => {
  const path = 'assets/oficinas/oficina-gloss-2026-12-12.webp';
  const bytes = readFileSync(new URL('../' + path, import.meta.url));
  const manifest = JSON.parse(readFileSync(new URL('./artwork-manifest.json', import.meta.url),'utf8'));
  const asset = manifest.artworks.find(a => a.target_path === path);
  const expected = '1064a30d0697d3812daccfd710686c62d9c0eb57b369011eb8f578ef498dec65';
  assert.equal(bytes.length,215578);
  assert.equal(createHash('sha256').update(bytes).digest('hex'),expected);
  assert.equal(asset?.sha256,expected);
  assert.equal(asset?.bytes,215578);
  assert.equal(asset?.width,1122);
  assert.equal(asset?.height,1402);
  assert.equal(asset?.mime_type,'image/webp');
  assert.equal(asset?.event_date,'2026-12-12');
  assert.equal(asset?.experience_key,'oficina-de-gloss');
});

test('Gloss 12/12: valor Pix vem de cada inscrição, não de preço fixo', () => {
  const src = readFileSync(new URL('./public.js',import.meta.url),'utf8');
  assert.match(src,/amountCents:\s*activeRegistration\.amountCents/);
});
