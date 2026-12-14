// Starter den færdige exe med en midlertidig profil og tjekker den.
// Kør: node test.mjs [--offentlig] [mappe til billeder]
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const pub = process.argv.includes('--offentlig');
const exe = path.resolve(process.env.MSYS_EXE || (pub ? 'offentlig' : 'færdig') + '/MSYS Trainer-win32-x64/MSYS Trainer.exe');
const shots = process.argv.slice(2).find((x) => !x.startsWith('--'));
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'msys-test-'));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let bad = 0;
const check = (ok, label) => {
  console.log(ok ? '  ok  ' : '  FEJL', label);
  if (!ok) bad++;
};

async function start() {
  const p = spawn(exe, ['--remote-debugging-port=9333', `--user-data-dir=${profile}`], { stdio: 'ignore' });
  let page;
  for (let i = 0; i < 60 && !page; i++) {
    await sleep(500);
    try {
      page = (await (await fetch('http://127.0.0.1:9333/json')).json()).find((t) => t.type === 'page');
    } catch {}
  }
  if (!page) throw new Error('programmet åbnede ikke');
  const ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((r) => (ws.onopen = r));
  let id = 0;
  const wait = {};
  const errors = [];
  ws.onmessage = (m) => {
    const d = JSON.parse(m.data);
    if (d.id) wait[d.id](d.result);
    else if (d.method === 'Runtime.exceptionThrown') errors.push(d.params.exceptionDetails.text);
  };
  const send = (method, params = {}) => new Promise((r) => { wait[++id] = r; ws.send(JSON.stringify({ id, method, params })); });
  await send('Runtime.enable');
  const ev = async (code) => (await send('Runtime.evaluate', { expression: `(async () => { ${code} })()`, awaitPromise: true, returnByValue: true })).result?.value;
  const shot = async (name) => {
    if (!shots) return;
    const r = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(shots, name + '.png'), Buffer.from(r.data, 'base64'));
  };
  const stop = async () => {
    await ev('window.close()').catch(() => {});
    const gone = new Promise((r) => p.once('exit', r));
    await Promise.race([gone, sleep(6000)]);
    if (p.exitCode === null) p.kill();
  };
  return { ev, errors, shot, stop, go: async (h) => { await ev(`location.hash = ${JSON.stringify(h)}`); await sleep(400); } };
}

let a = await start();
await sleep(800);
check((await a.ev('return document.title')).includes('MSYS'), 'forsiden åbner');
check((await a.ev('return location.protocol')) === 'file:', 'siden læses fra programmets egen mappe');
check((await a.ev("return typeof require + typeof process")) === 'undefinedundefined', 'siden har ikke adgang til computeren');
check(await a.ev("try { await fetch('https://example.com', { mode: 'no-cors' }); return false; } catch { return true; }"), 'internet er spærret');
await a.shot('forside');
await a.go('#/formler/duty-non');
check(await a.ev("return document.querySelectorAll('.fx-card').length > 10"), 'Formler virker');
await a.go('#/eksamen');
const local = await a.ev("return document.querySelectorAll('#exam-local input').length");
check(pub ? local === 0 && !(await a.ev('return !!TRAIN.localExams')) : true, pub ? 'ingen lokale eksamensopgaver i den offentlige udgave' : `lokale sæt: ${local}`);
await a.shot('eksamen');
await a.go('#/eksamen/f23/5/slut');
await a.ev("const st = APP.examView.runs['f23/5/slut']; st.exam.questions.forEach(q => document.querySelector('#q-' + q.n + ' button.opt[data-i=\"' + q.options.findIndex(o => o.ok) + '\"]').click()); document.getElementById('exam-submit').click();");
await sleep(300);
check(await a.ev("return document.querySelector('.exam-score').textContent.includes('214 / 214')"), 'en prøveeksamen kan afleveres');
for (const h of ['#/simulering/adc', '#/lommeregner/timerkode', '#/lommeregner/aflaes', '#/opslag', '#/lektion/L19/noter', '#/manual']) {
  await a.go(h);
  check((await a.ev('return document.querySelector("main").textContent.trim().length')) > 200, 'siden ' + h + ' vises');
}
check(a.errors.length === 0, 'ingen JavaScript-fejl ' + a.errors.join(' | '));
await a.stop();
await sleep(1500);
a = await start();
check(await a.ev("return (APP.store.get('examResults') || [])[0]?.score === 214"), 'forsøget er gemt, når programmet åbnes igen');
await a.stop();
await sleep(1000);
fs.rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 500 });
console.log(bad ? `${bad} fejl` : 'Alt bestået');
process.exit(bad ? 1 : 0);
