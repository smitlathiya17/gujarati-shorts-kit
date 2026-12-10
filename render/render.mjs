// Render a style page to a video (or stills) for one episode folder made by `python -m gskit audio`.
//
//   node render/render.mjs <style> <episode dir> [--out reel.mp4] [--fps 24] [--workers 3] [--size 1080x1920]
//   node render/render.mjs <style> <episode dir> --stills 1,6,20,40      -> <episode dir>/stills/<style>_<t>.jpg + sheet
//
// The repo root is served on 127.0.0.1; the episode folder is mounted at /@ep/. The page (styles/<style>/index.html) sets
// window.DUR, window.render(t) and window.READY. Frames are screenshotted in parallel workers, encoded with ffmpeg, joined,
// and muxed with the episode's mix.wav. Approach and browser flags follow Lemo-Opuscar's core/render (MIT, Lemomo / LemoLab).
import fs from 'fs'; import path from 'path'; import http from 'http'; import { spawn, execFileSync } from 'child_process';
import { fileURLToPath } from 'url';
import { chromium } from 'playwright-core';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2), opt = (k, d) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : d; };
const [style, epArg] = args;
if (!style || !epArg) { console.error('usage: node render/render.mjs <style> <episode dir> [--out f.mp4] [--stills t,t,...]'); process.exit(2); }
const EP = path.resolve(epArg), PAGE = path.join(ROOT, 'styles', style, 'index.html');
if (!fs.existsSync(PAGE)) { console.error(`no style "${style}" (looked for ${PAGE})`); process.exit(2); }
if (!fs.existsSync(path.join(EP, 'timeline.json'))) { console.error(`no timeline.json in ${EP}: run python -m gskit audio first`); process.exit(2); }
const [W, H] = opt('--size', '1080x1920').split('x').map(Number);
const FPS = +opt('--fps', 24), WK = +opt('--workers', 3);

// ——— static server: repo root + /@ep/ ———
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.json': 'application/json; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.ttf': 'font/ttf', '.woff2': 'font/woff2', '.png': 'image/png', '.jpg': 'image/jpeg', '.wav': 'audio/wav' };
const server = http.createServer((q, r) => {
  if (!/^(127\.0\.0\.1|localhost)(:\d+)?$/.test(q.headers.host || '')) { r.writeHead(403); return r.end(); }
  let u; try { u = decodeURIComponent(q.url.split('?')[0]); } catch { r.writeHead(400); return r.end(); }
  const [base, rest] = u.startsWith('/@ep/') ? [EP, u.slice(5)] : [ROOT, u];
  const p = path.resolve(base, '.' + path.sep + rest.replace(/^\/+/, ''));
  if (p !== base && !p.startsWith(base + path.sep)) { r.writeHead(403); return r.end(); }
  fs.readFile(p, (e, d) => { if (e) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': TYPES[path.extname(p)] || 'application/octet-stream' }); r.end(d); });
});
await new Promise(res => server.listen(0, '127.0.0.1', res));
const URL0 = `http://127.0.0.1:${server.address().port}/styles/${style}/index.html`;

const angle = process.env.LEMO_ANGLE || (process.platform === 'darwin' ? 'metal' : 'default');
const LAUNCH = { executablePath: process.env.CHROME || process.env.PLAYWRIGHT_CHROME || undefined,
  args: [...(angle === 'default' ? [] : [`--use-angle=${angle}`]), '--enable-gpu', '--ignore-gpu-blocklist', '--font-render-hinting=none', '--force-color-profile=srgb'] };
const browsers = new Set();
const die = async msg => { console.error(msg); for (const b of browsers) await b.close().catch(() => {}); server.close(); process.exit(1); };

async function open(q = '') {
  let b;
  try { b = await chromium.launch(LAUNCH); }
  catch (e) { await die(/Executable doesn't exist|playwright install/i.test(e.message) ? 'no headless browser: run `npm run setup-browser`, or set CHROME=/path/to/chrome' : e.message); }
  browsers.add(b);
  const page = await b.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
  page.on('pageerror', e => die('[page error] ' + e.message));
  page.on('console', m => { if (m.type() === 'error') console.error('[page]', m.text().slice(0, 300)); });
  await page.goto(URL0 + (q ? '?' + q : ''));
  try { await page.waitForFunction(() => window.READY === true, null, { timeout: 120000 }); }
  catch { await die('the page never set window.READY (open it with --stills 1 to see errors)'); }
  return { b, page };
}

const ff = (a, o = {}) => execFileSync('ffmpeg', ['-y', '-loglevel', 'error', ...a], { stdio: ['ignore', 'inherit', 'inherit'], ...o });

// ——— stills ———
const stills = opt('--stills', null);
if (stills) {
  const out = path.join(EP, 'stills'); fs.mkdirSync(out, { recursive: true });
  const { b, page } = await open('nosub=' + (args.includes('--nosub') ? 1 : 0));
  const ts = stills.split(',').map(Number), files = [];
  for (const t of ts) {
    await page.evaluate(t => window.render(t), t);
    const f = path.join(out, `${style}_${t}.jpg`); await page.screenshot({ path: f, type: 'jpeg', quality: 90 }); files.push(f);
  }
  await b.close();
  const n = files.length, cols = Math.min(5, n), rows = Math.ceil(n / cols), tw = 270, th = Math.round(tw * H / W);
  const lay = files.map((_, k) => `${(k % cols) * tw}_${Math.floor(k / cols) * th}`).join('|');
  const fil = files.map((_, k) => `[${k}]scale=${tw}:${th},drawtext=text='${ts[k]}s':x=6:y=6:fontsize=20:fontcolor=white:box=1:boxcolor=black@0.6[v${k}]`).join(';');
  const sheet = path.join(out, `${style}_sheet.jpg`);
  if (n > 1) ff([...files.flatMap(f => ['-i', f]), '-filter_complex', `${fil};${files.map((_, k) => `[v${k}]`).join('')}xstack=inputs=${n}:layout=${lay}:fill=black`, sheet]);
  console.log(n > 1 ? sheet : files[0]); server.close(); process.exit(0);
}

// ——— video ———
const out = path.resolve(opt('--out', path.join(EP, `reel_${style}.mp4`)));
const seg = fs.mkdtempSync(path.join(path.dirname(out), '.segs-'));
const probe = await open('nosub=0'); const DUR = await probe.page.evaluate(() => window.DUR); await probe.b.close(); browsers.delete(probe.b);
const TOTAL = Math.round(DUR * FPS), per = Math.ceil(TOTAL / WK), t0 = Date.now();
console.log(`${style}: ${DUR}s, ${TOTAL} frames, ${WK} workers`);
await Promise.all([...Array(WK)].map(async (_, w) => {
  const a = w * per, z = Math.min(TOTAL, a + per); if (a >= z) return;
  const { b, page } = await open('nosub=0');
  const enc = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-',
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '16', '-pix_fmt', 'yuv420p', `seg_${w}.mp4`], { cwd: seg, stdio: ['pipe', 'inherit', 'inherit'] });
  const closed = new Promise(r => enc.on('close', r));
  for (let f = a; f < z; f++) {
    await page.evaluate(t => window.render(t), f / FPS);
    const buf = await page.screenshot({ type: 'jpeg', quality: 94 });
    if (!enc.stdin.write(buf)) await new Promise(r => enc.stdin.once('drain', r));
    if ((f - a) % 120 === 0) console.log(`  w${w} ${f - a}/${z - a}  ${((Date.now() - t0) / 1000).toFixed(0)}s`);
  }
  enc.stdin.end(); if (await closed !== 0) await die(`ffmpeg failed in worker ${w}`);
  await b.close(); browsers.delete(b);
}));
fs.writeFileSync(path.join(seg, 'list.txt'), [...Array(WK)].map((_, w) => `file 'seg_${w}.mp4'`).filter((_, w) => w * per < TOTAL).join('\n'));
ff(['-f', 'concat', '-safe', '0', '-i', 'list.txt', '-c', 'copy', 'video.mp4'], { cwd: seg });
const mix = path.join(EP, 'mix.wav');
if (fs.existsSync(mix)) ff(['-i', path.join(seg, 'video.mp4'), '-i', mix, '-map', '0:v:0', '-map', '1:a:0', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', out]);
else fs.renameSync(path.join(seg, 'video.mp4'), out);
fs.rmSync(seg, { recursive: true, force: true });
console.log(`done ${out}  ${((Date.now() - t0) / 1000).toFixed(0)}s`);
server.close();
