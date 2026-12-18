const fs = require('fs');

const file = process.argv[2] || 'practice-data.csv';
const required = ['run_id', 'stage', 'status', 'duration_seconds', 'version'];
const stages = new Set(['received', 'processing', 'shipped', 'complete']);
const statuses = new Set(['pending', 'open', 'closed']);
const lines = fs.readFileSync(file, 'utf8').trimEnd().split(/\r?\n/);
if (!lines.length || !lines[0]) throw new Error('Input is empty');
const header = lines[0].split(',');
if (header.join('|') !== required.join('|')) throw new Error(`Header must be: ${required.join(',')}`);
if (lines.length < 2) throw new Error('Input must contain at least one data row');

const ids = new Set();
for (let i = 1; i < lines.length; i++) {
  const row = lines[i].split(',');
  if (row.length !== required.length) throw new Error(`Row ${i + 1}: expected ${required.length} fields`);
  const [runId, stage, status, duration, version] = row;
  if (!/^RUN-\d{4}$/.test(runId)) throw new Error(`Row ${i + 1}: invalid run_id`);
  if (ids.has(runId)) throw new Error(`Row ${i + 1}: duplicate run_id ${runId}`);
  ids.add(runId);
  if (!stages.has(stage)) throw new Error(`Row ${i + 1}: invalid stage ${stage}`);
  if (!statuses.has(status)) throw new Error(`Row ${i + 1}: invalid status ${status}`);
  if (!/^\d+$/.test(duration) || Number(duration) < 0 || Number(duration) > 3600) {
    throw new Error(`Row ${i + 1}: duration_seconds must be an integer from 0 to 3600`);
  }
  if (!/^Version [1-5]$/.test(version)) throw new Error(`Row ${i + 1}: invalid version`);
}
console.log(`PASS: ${file} has ${lines.length - 1} valid records`);
