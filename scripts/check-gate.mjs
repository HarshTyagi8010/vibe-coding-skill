#!/usr/bin/env node
// Usage: node check-gate.mjs <stage>   (run from the project root)
import { existsSync, readFileSync } from 'node:fs';

const stages = ['discovery', 'risk', 'design', 'build', 'test', 'deploy', 'launch'];
const outputs = {
  discovery: ['requirements.md'],
  risk: ['risks.md'],
  design: ['architecture.md', 'api-contract.md', 'design.md', 'metrics.md', 'tasks.md'],
  build: [],
  test: ['test-report.md'],
  deploy: ['deploy.md'],
};
const needsApproval = ['discovery', 'risk', 'design', 'test', 'deploy'];

const stage = process.argv[2];
const index = stages.indexOf(stage);
if (index < 0) {
  console.error(`Unknown stage. Use one of: ${stages.join(', ')}`);
  process.exit(2);
}

let approvals = {};
if (existsSync('.sdlc/approvals.json')) {
  try {
    approvals = JSON.parse(readFileSync('.sdlc/approvals.json', 'utf8'));
  } catch {
    console.error('.sdlc/approvals.json is not valid JSON');
    process.exit(1);
  }
}

const missing = [];
for (const prev of stages.slice(0, index)) {
  for (const file of outputs[prev]) {
    if (!existsSync(`.sdlc/${file}`)) missing.push(`${prev}: .sdlc/${file}`);
  }
  if (needsApproval.includes(prev) && approvals?.[prev] !== true) missing.push(`${prev}: user approval`);
}

if (missing.length) {
  console.error(`Cannot start "${stage}". Missing:\n- ${missing.join('\n- ')}`);
  process.exit(1);
}
console.log(`OK to start "${stage}"`);
