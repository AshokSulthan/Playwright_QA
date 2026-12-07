import {spawnSync} from 'node:child_process';import {mkdirSync,rmSync,readFileSync,writeFileSync,renameSync} from 'node:fs';import {summarize} from '../src/evidence.js';
const args=process.argv.slice(2);mkdirSync('reports',{recursive:true});
// Clear prior evidence before a run. Do not reuse an old passing report if the runner fails.
for(const path of ['reports/evidence.json','reports/evidence.tmp','test-results/playwright.json'])rmSync(path,{force:true});
const run=spawnSync(process.execPath,['node_modules/@playwright/test/cli.js','test',...args],{stdio:'inherit'});
let exitCode=run.status??1;
try{
 const report=JSON.parse(readFileSync('test-results/playwright.json','utf8'));
 const commit=process.env.GITHUB_SHA||process.env.BUILD_SOURCEVERSION||null;
 const summary=summarize(report,exitCode,{scope:args.length?'filtered':'full',commit});
 writeFileSync('reports/evidence.tmp',JSON.stringify(summary,null,2)+'\n');renameSync('reports/evidence.tmp','reports/evidence.json');
 console.log(`Evidence: ${summary.status} (${summary.passed}/${summary.total} passed; ${summary.scope})`);
 if(!args.length&&summary.status!=='PASS')exitCode=1;
}catch(e){console.error('No valid Playwright report:',e.message);exitCode=1;}
process.exitCode=exitCode;
