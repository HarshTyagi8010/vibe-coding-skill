// Checks that every agent and skill has the required frontmatter.
import { readFileSync, readdirSync } from 'node:fs';

const files = [
  ...readdirSync('agents').map((f) => [`agents/${f}`, f.replace('.md', '')]),
  ...readdirSync('skills').map((d) => [`skills/${d}/SKILL.md`, d]),
];
const errors = [];
for (const [path, expected] of files) {
  const head = readFileSync(path, 'utf8').replace(/\r/g, '').match(/^---\n([\s\S]*?)\n---/)?.[1];
  if (!head) { errors.push(`${path}: no frontmatter`); continue; }
  if (head.match(/^name: (.+)$/m)?.[1] !== expected) errors.push(`${path}: name must be "${expected}"`);
  if (!/^description: .+/m.test(head)) errors.push(`${path}: missing description`);
}
for (const f of ['.claude-plugin/plugin.json', '.claude-plugin/marketplace.json']) JSON.parse(readFileSync(f, 'utf8'));
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log(`Validated ${files.length} files`);
