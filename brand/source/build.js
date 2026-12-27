// Draws brand/banner.png and brand/banner.gif from a fresh run of this library. See README.md here.
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const puppeteer = require('puppeteer-core');

const HERE = __dirname;
const ROOT = path.join(HERE, '../..');
const OUT = path.join(HERE, 'out');
const W = 1600;
const H = 800;

const env = { ...process.env, POETRY_VIRTUALENVS_CREATE: 'true', POETRY_VIRTUALENVS_IN_PROJECT: 'true' };
const poetry = (...args) => execFileSync('uvx', ['--managed-python', '--python', '3.9', 'poetry@1.8.5', ...args],
  { cwd: ROOT, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit'] });

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const span = (cls, s) => `<span class="${cls}">${esc(s)}</span>`;

function testRun() {
  const out = poetry('run', 'pytest', '-v', '--color=no', '-p', 'no:cacheprovider', 'tests/test_otp_auth.py');
  const tests = [...out.matchAll(/^tests\/test_otp_auth\.py::\w+::(\w+) PASSED/gm)].map(m => m[1]);
  const summary = out.match(/(\d+) passed/);
  if (!summary || Number(summary[1]) !== tests.length) throw new Error('Unexpected pytest output:\n' + out);
  return [span('dim', '$ pytest -v tests/test_otp_auth.py'),
    ...tests.map(t => `${span('hi', 'PASSED')}  ${esc(t)}`),
    span('hi', `${tests.length} passed`)];
}

const repl = lines => lines.map(([prompt, text]) => prompt ? span('dim', prompt) + esc(text) : span('or', text));

async function usedBy(repo, file, pattern) {
  const url = `https://raw.githubusercontent.com/daily-coding-problem/${repo}/main/${file}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${url}: ${res.status}`);
  const lines = (await res.text()).split('\n').filter(l => pattern.test(l));
  if (!lines.length) throw new Error(`${repo} no longer has ${pattern} in ${file}; the banner would be wrong.`);
  return [span('dim', `# ${repo}/${file}`), ...lines.map(esc)];
}

async function items() {
  poetry('install');
  const demo = JSON.parse(poetry('run', 'python', 'brand/source/demo.py'));
  const dependency = /lib\/chatgpt-scraper-lib/;
  return [
    { label: 'Two-step codes', bar: 'Tests, then a code', caption: 'Parses OTP links and makes codes from a made-up secret',
      lines: [...testRun(), '', ...repl(demo.codes)] },
    { label: 'Sign-in choices', bar: 'Made-up accounts', caption: 'Each account picks basic or Google sign-in',
      lines: repl(demo.sign_in) },
    { label: 'Used by two scrapers', bar: 'Where it is used', caption: 'ChatGPT Scraper imports it; LeetCode Scraper lists it',
      lines: [
        ...await usedBy('chatgpt-scraper', 'pyproject.toml', dependency), '',
        ...await usedBy('chatgpt-scraper', 'main.py', /^from chatgpt\./), '',
        ...await usedBy('leetcode-scraper', 'pyproject.toml', dependency)] },
  ];
}

const font = f => `data:font/woff2;base64,${fs.readFileSync(require.resolve(f)).toString('base64')}`;
const avatar = () => `data:image/png;base64,${fs.readFileSync(path.join(HERE, 'avatar.png')).toString('base64')}`;

const css = () => `
@font-face{font-family:LibreFranklin;src:url(data:font/ttf;base64,${fs.readFileSync(path.join(HERE, 'LibreFranklin.ttf')).toString('base64')});font-weight:100 900}
@font-face{font-family:GM;src:url(${font('@fontsource-variable/geist-mono/files/geist-mono-latin-wght-normal.woff2')});font-weight:100 900}
*{box-sizing:border-box;margin:0;padding:0;font-variant-ligatures:none}
body{width:${W}px;height:${H}px;background:#FFCDB8;color:#17121F;font-family:LibreFranklin;overflow:hidden;position:relative;-webkit-font-smoothing:antialiased}
.frame{position:absolute;inset:0;border:4px solid #17121F}
.left{position:absolute;left:56px;top:48px;width:392px;bottom:108px}
.org{display:flex;align-items:center;gap:20px;font-size:22px;font-weight:500}
.org img{width:58px;height:58px;display:block;margin:-7px}
.name{font-size:54px;font-weight:800;letter-spacing:-.035em;line-height:1.08;margin-top:22px}
.sub{font-size:26px;line-height:1.25;color:#17121F;margin-top:12px;text-wrap:balance}
.rule{height:4px;background:#17121F;margin:22px 0 18px}
.item{height:62px;display:flex;align-items:center;font-size:31px;font-weight:500;color:#17121F;padding-left:20px;margin-left:-4px;white-space:nowrap}
.item.on{background:#5145DD;color:#fff;font-weight:700;box-shadow:inset 0 0 0 4px #17121F}
.win{position:absolute;left:484px;top:40px;width:1076px;height:644px;overflow:hidden;background:#17121F}
.bar{height:60px;display:flex;align-items:center;padding:0 28px;font:500 23px GM;border-bottom:2px solid #3B3366;color:#fff;white-space:pre}
.bar b{color:#A79FF8;font-weight:600;margin-right:14px}
.mono{padding:22px 24px;font:400 21.8px/35px GM;white-space:pre-wrap;overflow-wrap:anywhere;color:#EDEAFB}
.dim{color:#9A93BE}.hi{color:#A79FF8}.or{color:#F0A37E}
.entry{position:absolute;left:56px;bottom:48px;display:flex}
.entry i{width:46px;height:46px;margin:0 -4px 0 0;border:4px solid #17121F;background:#fff;font:800 29px/38px LibreFranklin;text-align:center}
.entry i:last-child{background:linear-gradient(#fff,#fff) 50% 78%/52% 4px no-repeat #5145DD}
.cap{position:absolute;left:484px;width:1076px;top:706px;text-align:center;font-size:31px;font-weight:500;letter-spacing:-.005em;white-space:nowrap}
`;

const html = (all, i, shown) => `<!doctype html><meta charset="utf-8"><style>${css()}</style>
<div class="frame"></div>
<div class="left"><div class="org"><img src="${avatar()}">Daily Coding Problem</div>
<div class="name">Scraper Lib</div><div class="sub">A Python library that drives ChatGPT with Selenium</div><div class="rule"></div>
${all.map((x, j) => `<div class="item${j === i ? ' on' : ''}">${x.label}</div>`).join('')}</div><div class="entry"><i>L</i><i>I</i><i>B</i><i>R</i><i>A</i><i>R</i><i></i></div>
<div class="win"><div class="bar"><b>›</b>${all[i].bar}</div>
<div class="mono">${all[i].lines.slice(0, Math.ceil(all[i].lines.length * shown)).join('\n')}</div></div>
<div class="cap">${all[i].caption}</div>`;

async function main() {
  if (!process.env.CHROME) throw new Error('Set CHROME to a Chrome or chrome-headless-shell executable.');
  const all = await items();
  fs.rmSync(OUT, { recursive: true, force: true });
  fs.mkdirSync(OUT);
  const browser = await puppeteer.launch({ executablePath: process.env.CHROME, headless: 'shell', args: ['--hide-scrollbars'] });
  try {
    const page = await browser.newPage();
    await page.setViewport({ width: W, height: H });
    const shot = async (i, shown, file) => {
      await page.setContent(html(all, i, shown), { waitUntil: 'load' });
      await page.evaluate(() => document.fonts.ready);
      const clipped = await page.evaluate(() => {
        const box = s => document.querySelector(s).getBoundingClientRect();
        const wide = [...document.querySelectorAll('.item,.cap,.bar')].some(e => e.scrollWidth > e.clientWidth);
        return wide || box('.mono').bottom > box('.win').bottom;
      });
      if (clipped) throw new Error(`Banner state ${i} does not fit.`);
      await page.screenshot({ path: file });
    };
    await shot(0, 1, path.join(ROOT, 'brand/banner.png'));
    let list = '';
    let frame = 0;
    for (let i = 0; i < all.length; i++) {
      for (const [shown, seconds] of [[0.15, 0.35], [0.45, 0.3], [0.75, 0.3], [1, 2.4]]) {
        const name = `${String(frame++).padStart(3, '0')}.png`;
        await shot(i, shown, path.join(OUT, name));
        list += `file '${name}'\nduration ${seconds}\n`;
      }
    }
    // The concat demuxer ignores the last duration unless the last frame is listed again.
    list += `file '${String(frame - 1).padStart(3, '0')}.png'\n`;
    fs.writeFileSync(path.join(OUT, 'list.txt'), list);
  } finally {
    await browser.close();
  }
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-i', path.join(OUT, 'list.txt'), '-vf',
    'fps=10,split[a][b];[a]palettegen=max_colors=96:stats_mode=diff[p];[b][p]paletteuse=dither=none:diff_mode=rectangle',
    '-loop', '0', path.join(ROOT, 'brand/banner.gif')], { stdio: 'inherit' });
  console.log('Wrote brand/banner.png and brand/banner.gif');
}

main().catch(e => { console.error(e.message); process.exit(1); });
