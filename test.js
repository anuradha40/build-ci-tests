const fs = require('fs');
const { spawnSync } = require('child_process');

function run(name, content, shouldPass) {
  const file = `.tmp-${name}.csv`;
  fs.writeFileSync(file, content);
  const result = spawnSync(process.execPath, ['validate.js', file], { encoding: 'utf8' });
  fs.unlinkSync(file);
  const passed = result.status === 0;
  if (passed !== shouldPass) throw new Error(`${name} expected ${shouldPass ? 'PASS' : 'FAIL'} but got ${passed ? 'PASS' : 'FAIL'}\n${result.stderr}`);
  console.log(`${name}: ${passed ? 'PASS' : 'EXPECTED FAIL'}`);
}

const header = 'run_id,stage,status,duration_seconds,version\n';
run('normal-input', header + 'RUN-0001,processing,pending,41,Version 1\n', true);
run('missing-input', header, false);
run('constraint-violation', header + 'RUN-0001,processing,pending,-1,Version 1\n', false);
console.log('All CI test cases behaved as expected');
