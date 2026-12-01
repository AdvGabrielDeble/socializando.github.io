import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

test('Fábrica de Inventores Kids: arte original íntegra e manifesto consistente',()=>{
  const path='assets/oficinas/fabrica-de-inventores-kids-2026-12-05.webp';
  const bytes=readFileSync(new URL('../'+path,import.meta.url));
  const manifest=JSON.parse(readFileSync(new URL('./artwork-manifest.json',import.meta.url),'utf8'));
  const item=manifest.artworks.find(x=>x.target_path===path);
  const sha='50877165db0dd4fc0b9ca4b60b06be25b93beeaa43873e0c66bb38bc5790d950';
  assert.equal(bytes.length,254644);
  assert.equal(createHash('sha256').update(bytes).digest('hex'),sha);
  assert.equal(item?.sha256,sha);
  assert.equal(item?.bytes,254644);
  assert.equal(item?.event_date,'2026-12-05');
  assert.equal(item?.experience_key,'fabrica-de-inventores-kids');
});

test('Formulario oferece limites de idade mínima e máxima para Turma Kids',()=>{
  const src=readFileSync(new URL('./public.js',import.meta.url),'utf8');
  assert.match(src,/ageInput\.min = String\(ageBounds\.minimum\)/);
  assert.match(src,/ageInput\.max = String\(ageBounds\.maximum\)/);
  assert.match(src,/amountCents:\s*activeRegistration\.amountCents/);
});
