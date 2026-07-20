#!/usr/bin/env node
/**
 * new-deck.mjs — gera esqueleto monolítico de deck.
 *
 * Uso:
 *   node scripts/new-deck.mjs <deck-id>
 *
 * Cria slides/<deck-id>/index.tsx baseado em slides/exemplo/index.tsx.
 * Substitui prefixos (ex- → <deck-id>-) e Deck.id.
 */

import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, '..');

const deckId = process.argv[2];
if (!deckId) {
  console.error('Uso: node scripts/new-deck.mjs <deck-id>');
  console.error('Exemplo: node scripts/new-deck.mjs plus-pitch');
  process.exit(1);
}

if (!/^[a-z][a-z0-9-]*$/.test(deckId)) {
  console.error(`deck-id inválido: "${deckId}"`);
  console.error('Regras: lowercase, hífen, começa com letra. Ex: plus-pitch, barry-q1.');
  process.exit(1);
}

const target = resolve(root, 'slides', deckId);
if (existsSync(target)) {
  console.error(`Já existe: ${target}`);
  process.exit(1);
}

const exemplo = readFileSync(resolve(root, 'slides/exemplo/index.tsx'), 'utf-8');
const prefix = deckId.replace(/-/g, '_');

const out = exemplo
  .replace(/\bex-/g, `${prefix}-`)
  .replace(/\bex_/g, `${prefix}_`)
  .replace(/className="ex-/g, `className="${prefix}-`)
  .replace(/EXEMPLO · PREFAB/g, deckId.toUpperCase())
  .replace(/id: 'exemplo'/g, `id: '${deckId}'`)
  .replace(/title: 'Exemplo · Fletcher Pattern'/g, `title: '${deckId}'`);

mkdirSync(target, { recursive: true });
writeFileSync(resolve(target, 'index.tsx'), out, 'utf-8');

console.log(`✓ slides/${deckId}/index.tsx criado`);
console.log(`  npm run dev → abre /s/${deckId}`);
