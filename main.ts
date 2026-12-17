import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const entry = "Your honour, I only did what he begged for at midnight: 'five more minutes.' He has renewed that contract every night since.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || process.env.ENTRY_OUT || '/output';

function writeEntry(dir: string): string {
  mkdirSync(dir, { recursive: true });
  const target = join(dir, 'entry.txt');
  writeFileSync(target, entry + '\n', { encoding: 'utf8', mode: 0o644 });
  return target;
}

const written = writeEntry(outDir);
const readBack = readFileSync(written, 'utf8');
if (readBack !== entry + '\n') {
  throw new Error('entry read-back mismatch');
}
if (entry.trim().length === 0) {
  throw new Error('entry must not be blank');
}
function validatePillow(text: string): void {
  if (text.length > 160) throw new Error('pillow line over 160 gate');
  if (!text.startsWith('Your honour,')) throw new Error('courtroom voice missing');
  if (!text.includes('five more minutes')) throw new Error('midnight bargain missing');
  if (!text.endsWith('every night since.')) throw new Error('renewal closer missing');
}
function describePillow(text: string): string {
  return 'contract=' + text.includes('renewed that contract') + ', midnight=' + text.includes('at midnight');
}
console.log('pillow check: ' + describePillow(entry));
validatePillow(entry);
console.log('wrote ' + written + ' (' + entry.length + ' chars, gate 160)');
