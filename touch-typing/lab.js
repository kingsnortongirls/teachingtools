'use strict';
const icons = {
  keyboard:
    'M2 5h20v14H2z M5 9h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1 M5 12h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1 M8 15.5h8',
  Learn: 'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
  Practise: 'M21 12a9 9 0 1 1-9-9 9 9 0 0 1 9 9M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0M12 12h.1',
  'Speed test': 'M9 2h6m-3 0v3m6 2 2-2m-8 9 4-4m4 3.5a8 8 0 1 1-16 0 8 8 0 0 1 16 0',
  Arcade: 'M6 6h12q3 0 4 10t-6 0H8q-7 10-6 0T6 6M6 11h4m-2-2v4m7-1h.1m2.9-2h.1',
  'My progress': 'M4 20v-8h3v8zm7 0V4h3v16zm7 0V8h3v12z',
  Teacher: 'M2 9l10-5 10 5-10 5z M6 11v6q6 5 12 0v-6m4-2v7',
  Settings: 'M3 6h6m4 0h8M3 17h12m4 0h2M13 6a2 2 0 1 1-4 0 2 2 0 0 1 4 0M19 17a2 2 0 1 1-4 0 2 2 0 0 1 4 0',
  map: 'M8 5h13M8 12h13M8 19h13M3 5h.1M3 12h.1M3 19h.1',
  reset: 'M4 9a8.5 8.5 0 1 1 .2 7M4 3v6h6',
  sound: 'M3 9h4l5-4v14l-5-4H3zM16 8q4 4 0 8m3-11q7 7 0 14',
  quiet: 'M3 9h4l5-4v14l-5-4H3zM16 9l6 6m0-6-6 6',
  trophy: 'M6 4h12v6a6 6 0 1 1-12 0zM6 6H2q0 7 5 7m11-7h4q0 7-5 7m-5 3v4m-5 1h10',
};
function icon(k) {
  return `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icons[k]}"/></svg>`;
}
const pages = ['Learn', 'Practise', 'Speed test', 'Arcade', 'My progress', 'Teacher'];
const empty = () => ({
  version: 1,
  current: 0,
  done: {},
  keys: {},
  history: [],
  games: {},
  seconds: 0,
  count: 0,
  blind: false,
  personal: false,
});
let profile = empty(),
  prefs = {},
  page = 'Learn',
  run = null,
  timer,
  db = true,
  ctx,
  custom = '',
  demo = false;
const key = 'kngs.touch.v1';
try {
  profile = JSON.parse(localStorage.getItem(key)) || profile;
  prefs = JSON.parse(localStorage.getItem(key + '.settings')) || {};
} catch {
  db = false;
}
function save() {
  try {
    localStorage.setItem(key, JSON.stringify(profile));
    localStorage.setItem(key + '.settings', JSON.stringify(prefs));
  } catch {
    db = false;
  }
  $('saveState').textContent = db
    ? 'Progress saved on this browser'
    : 'Storage unavailable. Download your progress before leaving.';
}
function closePop() {
  $('pop').close();
  $('pop').innerHTML = '';
  $('paper').innerHTML = '';
}
function modal(title, body) {
  pause();
  $('pop').innerHTML =
    `<div class="between"><h2 id="popupTitle">${title}</h2><button aria-label="Close" class="x" onclick="closePop()">×</button></div>${body}`;
  $('pop').setAttribute('aria-labelledby', 'popupTitle');
  $('pop').showModal();
  $('pop').scrollTop = 0;
}
function download(blob, name) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 30000);
}
function printPage(landscape = false) {
  let rule = document.createElement('style');
  rule.textContent =
    '@page {size:A4 ' +
    (landscape ? 'landscape' : 'portrait') +
    '; margin:' +
    (landscape ? '0' : '12mm') +
    '}';
  document.head.append(rule);
  window.print();
  rule.remove();
}
const done = () => Object.keys(profile.done).length;
const num = (n) => String(n).padStart(2, '0');
const star = (a) => (a >= 95 ? 3 : a >= 90 ? 2 : a >= 85 ? 1 : 0);
const rank = (r) => ranks.filter(([, w, a]) => r.wpm >= w && r.accuracy >= a).at(-1)?.[0];
function courseAward() {
  if (done() !== 60) return null;
  const results = Object.values(profile.done);
  return {
    course: true,
    date: profile.finished || Math.max(...results.map((r) => r.date)),
    accuracy: profile.finalAccuracy ?? Math.floor(results.reduce((a, b) => a + b.accuracy, 0) / 60),
  };
}
function bestAward() {
  let best = profile.history
    .filter(rank)
    .sort(
      (a, b) =>
        ranks.findIndex((r) => r[0] === rank(b)) - ranks.findIndex((r) => r[0] === rank(a)) || b.wpm - a.wpm,
    )[0];
  return best ? { ...best, rank: rank(best) } : null;
}
function options(list, selected) {
  return list
    .map((s, i) => `<option value="${i}" ${i === selected ? 'selected' : ''}>${esc(s)}</option>`)
    .join('');
}
function sound(freq = 620) {
  if (!prefs.sound || !window.AudioContext) return;
  ctx ??= new AudioContext();
  if (ctx.state === 'suspended') ctx.resume();
  const o = ctx.createOscillator(),
    g = ctx.createGain();
  o.connect(g);
  g.connect(ctx.destination);
  o.frequency.value = freq;
  g.gain.value = 0.06;
  g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.085);
  o.start();
  o.stop(ctx.currentTime + 0.09);
}
function theme() {
  document.body.className = ['contrast', 'large', 'simple', 'readable', 'still']
    .filter((p) => prefs[p])
    .join(' ');
  save();
}
function rail() {
  $('rail').innerHTML =
    `<div class="brand"><span>${icon('keyboard')}</span><div>KNGS<small>Touch Typing Lab</small></div></div>
 <nav>${pages.map((p, i) => `<button ${p === page ? 'aria-current="page"' : ''} onclick="go(${i})">${icon(p)}${p}</button>`).join('')}</nav>
 <div class="sidebarFoot"><button class="courseProgress" onclick="courseMap()"><span class="between">Your course <b>${Math.floor((done() / 60) * 100)}%</b></span><progress value="${done()}" max="60"></progress>${done()} of 60 lessons complete</button>
 <button onclick="settings()">${icon('Settings')} Settings</button></div>`;
  $('head').innerHTML =
    `<strong>${page}</strong><div class="row"><button onclick="courseMap()">${icon('map')} All lessons</button><button id="audio" onclick="prefs.sound=!prefs.sound;save();rail();sound()" aria-label="${prefs.sound ? 'Mute sound' : 'Enable sound'}">${icon(prefs.sound ? 'sound' : 'quiet')}</button><button aria-label="Settings" onclick="settings()">${icon('Settings')}</button></div>`;
}
function stop() {
  clearInterval(timer);
  run = null;
  demo = false;
}
function go(i, n) {
  closePop();
  stop();
  page = pages[i];
  rail();
  window.scrollTo(0, 0);
  if (i === 0) lesson(n ?? profile.current);
  else [null, practice, speed, arcade, progress, teacher][i]();
}
function title(tag, h, body = '') {
  return `<div class="intro"><div class="tag">${tag}</div><h1>${h}</h1>${body ? '<p>' + body + '</p>' : ''}</div>`;
}
function courseMap() {
  modal(
    'All lessons',
    `<p>12 units · 60 lessons. Earn one star for 85% first-try accuracy, two for 90% or three for 95%. Choose any lesson or take a <button class="link" onclick="go(2)">placement test</button>. Earn at least one star in every lesson for your course certificate.</p>${units
      .map(
        (u, i) =>
          `<details ${i === Math.floor(profile.current / 5) ? 'open' : ''}><summary>${num(i + 1)} · ${u} <small>${rows.slice(i * 5, i * 5 + 5).filter((_, j) => profile.done[i * 5 + j]).length}/5</small></summary>${rows
            .slice(i * 5, i * 5 + 5)
            .map(([s], j) => {
              let n = i * 5 + j;
              return `<button class="lessonLink ${n === profile.current ? 'selected' : ''}" onclick="go(0,${n})"><span>${num(n + 1)} &nbsp; ${s}</span><b>${profile.done[n] ? '★'.repeat(star(profile.done[n].accuracy)) : '→'}</b></button>`;
            })
            .join('')}</details>`,
      )
      .join('')}`,
  );
}
function settings() {
  modal(
    'Settings',
    `<p>Choose the support that works for you.</p>${Object.entries({
      sound: 'Sound effects',
      large: 'Larger typing text',
      contrast: 'High contrast',
      readable: 'Wider spacing and a clear sans serif font',
      still: 'Reduce motion',
      simple: 'Distraction-free layout',
      hints: 'Keep the guide on in lessons',
      bRight: 'Use the right index finger for B',
    })
      .map(
        ([k, v]) =>
          `<label class="check"><input type="checkbox" ${prefs[k] ? 'checked' : ''} onchange="prefs.${k}=this.checked;theme();rail()"> ${v}</label>`,
      )
      .join('')}
 <label>Space bar<select onchange="prefs.thumb=this.value;save()"><option>Right</option><option ${prefs.thumb === 'Left' ? 'selected' : ''}>Left</option></select></label><div class="row"><button class="primary" onclick="closePop()">Done</button><button onclick="storageMenu()">Save &amp; load</button></div>`,
  );
}
$('pop').onclose = () => {
  if (run && $('guide')) {
    if (prefs.hints && run.type === 'lesson') run.hidden = false;
    $('guide').outerHTML = guide();
    light(run.text[run.pos]);
  }
};
function lesson(n, show = false) {
  const [name, tip, ...lines] = rows[n];
  demo = show;
  const params = new URLSearchParams(location.search);
  let target = Number(params.get('lesson')) === n + 1 ? Number(params.get('target')) : 85;
  if (!show) {
    profile.current = n;
    save();
  }
  start({
    type: show ? 'demo' : 'lesson',
    n,
    lines,
    target: [85, 90, 95].includes(target) ? target : 85,
    name,
    tip,
    tag: show
      ? 'Teacher demonstration'
      : `Unit ${num(1 + Math.floor(n / 5))} &nbsp; / &nbsp; ${units[Math.floor(n / 5)]} &nbsp; / &nbsp; Lesson ${num(n + 1)}`,
  });
}
function start(config) {
  clearInterval(timer);
  run = {
    ...config,
    original: config.lines,
    pos: 0,
    round: 0,
    total: 0,
    hits: 0,
    errors: 0,
    failed: false,
    t0: null,
    elapsed: 0,
    paused: false,
    hidden: false,
    stats: {},
    slices: [],
    allHidden: true,
  };
  if (config.limit)
    run.lines = [(config.lines[0] + ' ').repeat(Math.ceil(10000 / (config.lines[0].length + 1)))];
  showRound();
}
function showRound() {
  let r = run;
  r.pos = 0;
  r.text = r.lines[r.round];
  r.failed = false;
  r.paused = false;
  r.t0 = null;
  r.hidden = r.type === 'test' || (r.type === 'lesson' && r.round >= 2 && !prefs.hints);
  $('main').innerHTML = `<div class="between">${title(r.tag, r.name, r.tip)}</div>
 <section class="card typing"><div class="between tools"><b>${r.type === 'lesson' || demo ? ['Guided practice', 'Build a rhythm', 'From memory', 'Independent check'][r.round] : r.type === 'test' ? 'Timed test' : r.limit ? 'Timed practice' : 'Free practice'}</b>
 <div class="row stats"><span id="clock">0:00</span><span id="wpm">0 WPM</span><span id="acc">100% accuracy</span>
 <button aria-label="Restart activity" title="Restart activity" onclick="restart()">${icon('reset')}</button></div></div>
 <div id="line" role="group" tabindex="0" aria-label="Typing exercise"></div>
 <div class="between baseline"><div id="status" role="status">${r.limit ? 'Start typing to start the timer' : r.type === 'lesson' ? (r.round === 0 ? 'Start typing · Aim for ' + r.target + '% first-try accuracy' : r.round === 1 ? 'Next line · Keep a steady pace' : r.hidden ? 'Try this line without hints. Select Show guide if needed.' : 'Next line · Aim for accuracy') : 'Start typing on your keyboard'}</div>
 ${r.lines.length > 1 ? `<div class="row rounds">${r.lines.map((_, i) => `<i class="${i <= r.round ? 'on' : ''}"></i>`).join('')} ${r.round + 1} / ${r.lines.length}</div>` : r.limit ? '' : `<small id="counter"></small>`}</div></section>
 ${guide()}<div class="between actions"><button onclick="exitRun()">${r.type === 'lesson' ? 'Choose lesson' : '← Back'}</button><button id="pause" onclick="pauseToggle()">Pause</button></div>`;
  render();
  $('line').focus({ preventScroll: true });
  timer = setInterval(tick, 150);
}
function exitRun() {
  if (run.type === 'lesson') courseMap();
  else go(pages.indexOf(page));
}
function restart() {
  const { type, n, limit, name, tag, tip, target, category } = run;
  if (type === 'lesson' || demo) lesson(n, demo);
  else start({ type, lines: run.original, limit, name, tag, tip, target, category });
}
function seconds() {
  return run.elapsed + (run.t0 === null ? 0 : (performance.now() - run.t0) / 1000);
}
function metrics() {
  let s = seconds(),
    r = run;
  return {
    accuracy: r.total ? Math.floor((100 * r.hits) / r.total) : 100,
    wpm: Math.floor((r.total * 12) / Math.max(s, 1)),
    seconds: Math.round(s),
    date: Date.now(),
    errors: r.errors,
  };
}
function tick() {
  if (!run) return;
  if (run.game) return gameTick();
  if (run.limit && seconds() >= run.limit) {
    finish();
    return;
  }
  let m = metrics(),
    s = run.limit ? Math.ceil(run.limit - seconds()) : m.seconds;
  $('clock').textContent = Math.floor(s / 60) + ':' + num(s % 60);
  $('wpm').textContent = (seconds() < 1 ? 0 : m.wpm) + ' WPM';
  $('acc').textContent = m.accuracy + '% accuracy';
}
function render(wrong) {
  const r = run,
    p = r.pos,
    t = r.text;
  let span = Math.min(
    60,
    Math.max(
      12,
      Math.floor(($('line').clientWidth - 25) / (parseFloat(getComputedStyle($('line')).fontSize) * 0.82)),
    ),
  );
  let from = Math.max(0, Math.floor(p / span) * span);
  $('line').innerHTML = [...t.slice(from, from + span)]
    .map(
      (ch, i) =>
        `<span class="${i + from < p ? 'typed' : i + from === p ? (r.failed ? 'now bad' : 'now') : ''}">${ch === ' ' && i + from === p ? '␣' : esc(ch)}</span>`,
    )
    .join('');
  if ($('counter')) $('counter').textContent = p + ' / ' + t.length;
  light(t[p], wrong);
  tick();
}
function toggleHint() {
  run.hidden = !run.hidden;
  light(run.text[run.pos]);
}
function freeze() {
  run.elapsed = seconds();
  run.t0 = null;
  clearInterval(timer);
}
function pause() {
  if (!run || run.paused) return;
  if (run.limit && run.t0 !== null && !run.game) return;
  freeze();
  run.paused = true;
  if ($('pause')) $('pause').textContent = 'Resume';
  if ($('status')) $('status').textContent = 'Paused. Select Resume or continue typing.';
}
function pauseToggle() {
  if (run.limit && !run.game && run.t0 !== null) {
    modal(
      'End timed activity?',
      '<p>The clock keeps running during a timed activity.</p><div class="row"><button onclick="closePop()">Continue</button><button onclick="exitRun();closePop()">End activity</button></div>',
    );
    return;
  }
  if (!run.paused) {
    pause();
    return;
  }
  run.paused = false;
  if (!run.game || run.started) {
    run.t0 = performance.now();
    timer = setInterval(tick, run.game ? 35 : 150);
  }
  if ($('pause')) $('pause').textContent = 'Pause';
  if ($('status'))
    $('status').textContent = run.game && !run.started ? 'Press a letter to begin' : 'Keep going';
}
window.addEventListener('blur', pause);
window.addEventListener('resize', () => {
  if (run && !run.game) render();
});
document.addEventListener('keydown', (e) => {
  if (!run || $('pop').open || e.metaKey || e.ctrlKey || e.altKey || e.isComposing) return;
  if (e.key === 'Escape') {
    pauseToggle();
    return;
  }
  if (
    e.target.matches('input,select,textarea') ||
    e.key.length !== 1 ||
    (e.key === ' ' && e.target.matches('button:focus-visible') && e.target === document.activeElement)
  )
    return;
  e.preventDefault();
  if (e.repeat) return;
  if (run.paused) pauseToggle();
  if (run.game) {
    if (e.target.matches('button')) e.target.blur();
    gameInput(e.key);
    return;
  }
  const r = run;
  if (e.target.matches('button')) $('line').focus({ preventScroll: true });
  if (r.t0 === null) {
    r.t0 = performance.now();
    if (r.limit) $('pause').textContent = 'End activity';
  }
  if (r.limit && seconds() >= r.limit) {
    finish();
    return;
  }
  const wanted = r.text[r.pos],
    base = keyInfo(wanted).base;
  if (!r.hidden) r.allHidden = false;
  if (e.key !== wanted) {
    sound(166);
    r.errors++;
    r.failed = true;
    $('status').textContent =
      'Try ' +
      (wanted === ' ' ? 'Space' : wanted) +
      ' again.' +
      (e.getModifierState('CapsLock') ? ' Caps Lock is on.' : '');
    render(e.key);
    return;
  }
  sound();
  r.total++;
  if (!r.failed) r.hits++;
  const k = (r.stats[base] ??= [0, 0]);
  k[1]++;
  if (!r.failed) k[0]++;
  let slice = Math.floor(seconds() / 10);
  r.slices[slice] = (r.slices[slice] || 0) + 1;
  r.failed = false;
  r.pos++;
  $('status').textContent = r.hidden ? 'Eyes on the text' : 'Keep your fingers close to the home row';
  if (r.pos === r.text.length) {
    if (r.round === r.lines.length - 1) {
      finish();
      return;
    }
    freeze();
    r.round++;
    showRound();
    return;
  }
  render();
});
function stats(items) {
  return (
    '<div class="tiles">' +
    items.map(([v, k]) => `<div><strong>${v}</strong><small>${k}</small></div>`).join('') +
    '</div>'
  );
}
function weak(keys = profile.keys) {
  return Object.entries(keys)
    .filter(([k, [a, b]]) => a < b && k !== ' ')
    .sort((a, b) => a[1][0] / a[1][1] - b[1][0] / b[1][1])
    .map(([k]) => k)
    .slice(0, 4);
}
function finish() {
  freeze();
  const r = run;
  if (r.limit) r.elapsed = r.limit;
  const m = metrics();
  run = null;
  closePop();
  if (demo) {
    go(5);
    return;
  }
  const test = r.type === 'test',
    learn = r.type === 'lesson',
    pass = learn && m.accuracy >= r.target;
  let next,
    first = false;
  if (!r.total) {
    go(pages.indexOf(page));
    modal(
      'Time is up',
      '<p>Try again and press the highlighted key to begin. No result has been recorded.</p>',
    );
    return;
  }
  if (learn) {
    if (pass) {
      if (!profile.done[r.n] || profile.done[r.n].accuracy < m.accuracy) profile.done[r.n] = m;
      if (done() === 60 && !profile.finished) {
        profile.finished = m.date;
        profile.finalAccuracy = courseAward().accuracy;
        first = true;
      }
      next = Array.from({ length: 60 }, (_, i) => (i + 1 + r.n) % 60).find((n) => !profile.done[n]);
      profile.current = next ?? 0;
    } else next = r.n;
  }
  if (test) {
    m.category = r.category;
    const best = Math.max(
      0,
      ...profile.history
        .filter((h) => h.seconds === m.seconds && h.category === m.category)
        .map((h) => h.wpm),
    );
    if (best && m.wpm > best) profile.personal = true;
    profile.history.push(m);
  }
  if (r.allHidden && m.accuracy >= 85) profile.blind = true;
  profile.seconds += m.seconds;
  profile.count += r.total;
  for (const [k, [a, b]] of Object.entries(r.stats)) {
    const v = (profile.keys[k] ??= [0, 0]);
    v[0] += a;
    v[1] += b;
  }
  save();
  rail();
  sound(890);
  const misses = weak(r.stats),
    words = misses.map((k) => esc(k.toUpperCase())).join(', ');
  const intervals = Array.from({ length: Math.floor(m.seconds / 10) }, (_, i) => r.slices[i] || 0);
  const consistency =
    intervals.length > 1 && Math.max(...intervals)
      ? Math.round((100 * Math.min(...intervals)) / Math.max(...intervals)) + '%'
      : 'N/A';
  let suggested = m.accuracy < 85 ? 0 : m.wpm < 15 ? 5 : m.wpm < 25 ? 25 : m.wpm < 35 ? 30 : 45;
  $('main').innerHTML =
    title(
      r.name,
      first
        ? 'Course complete!'
        : pass
          ? 'Lesson complete'
          : learn
            ? 'Keep practising'
            : test
              ? rank(m) || 'Speed test complete'
              : 'Practice complete',
      learn
        ? pass
          ? 'You earned ' + star(m.accuracy) + ' out of 3 stars.'
          : 'Aim for ' + r.target + '% first-try accuracy. Slow down and try again.'
        : test
          ? 'Your speed is based on five correct characters per word.'
          : 'You completed the practice activity.',
    ) +
    `<section class="card"><div class="tag">${learn ? '★'.repeat(star(m.accuracy)) + '☆'.repeat(3 - star(m.accuracy)) + ' &nbsp; · &nbsp; ' : ''}${r.hits} of ${r.total} right first time</div>
 ${stats([
   [m.accuracy + '%', 'First-try accuracy'],
   [m.wpm, 'Words per minute'],
   [r.errors, 'Incorrect presses'],
   [m.seconds + 's', 'Active time'],
 ])}
 ${test ? `<p>${Math.round((r.total * 60) / m.seconds)} characters per minute · ${consistency} consistency (slowest compared with fastest complete 10 seconds) · ${Math.max(...profile.history.filter((h) => h.category === m.category && h.seconds === m.seconds).map((h) => h.wpm))} WPM personal best here</p>` : ''}
 <h2>${misses.length ? 'Give ' + words + ' another go' : r.errors ? 'Practise spacing with your thumb' : 'Every key right first time!'}</h2>
 <p>${misses.length ? 'Start with your fingers on the home row and practise these reaches slowly.' : 'Relax your hands before the next round.'}</p>
 <div class="row">
 ${first ? '<button class="primary" onclick="certificate(true)">Create your course certificate</button>' : ''}
 ${test && rank(m) ? '<button class="primary" onclick="certificate(false)">Best speed certificate</button>' : ''}
 ${learn && next !== undefined ? `<button class="primary" onclick="go(0,${next})">${pass ? 'Next lesson' : 'Retry lesson'} →</button>` : ''}
 ${test ? `<button onclick="go(0,${suggested})">Suggested lesson · ${rows[suggested][0]}</button>` : ''}
 ${misses.length ? '<button id="retryKeys">Practise tricky keys</button>' : ''}
 <button onclick="go(${learn ? 0 : test ? 2 : 1},${r.n ?? 'undefined'})">${learn ? 'Repeat lesson' : 'Go again'}</button>${learn ? '<button id="longer">5-minute practice</button>' : ''}<button onclick="go(4)">My progress</button></div></section>`;
  if ($('longer'))
    $('longer').onclick = () =>
      start({
        type: 'practice',
        limit: 300,
        lines: [r.lines.join(' ')],
        name: r.name,
        tag: 'Extra practice',
        tip: 'Repeat these four lines at a steady pace.',
      });
  if ($('retryKeys')) $('retryKeys').onclick = () => drill(misses.join(''));
  window.scrollTo(0, 0);
  if (first) certificate(true);
}
function clean(s) {
  return s.replace(/[’‘]/g, "'").replace(/[“”]/g, '"').replace(/[–—]/g, '-').replace(/\s+/g, ' ').trim();
}
function validate(s) {
  if (!s || [...s].some((c) => !keyMap.has(c))) {
    alert('Use text you can type on a UK keyboard. Check for blank text or unsupported symbols.');
    return false;
  }
  return true;
}
function drill(letters, limit) {
  if (!validate(letters)) return;
  page = 'Practise';
  rail();
  let pool = new Set(letters.toLowerCase() + gamePool().letters.join(''));
  let list = tests['Common words']
    .split(' ')
    .filter((w) => [...letters].some((c) => w.includes(c)) && [...w].every((c) => pool.has(c)));
  let pairs = [...letters].map((c) => {
    let h = homes[keyInfo(c).f];
    return h + c + h + ' ' + c + c;
  });
  let sample = [...pairs, ...pairs.reverse(), ...list.slice(0, 5), ...pairs].join(' ');
  start({
    name: 'Targeted practice',
    type: 'practice',
    tag: 'Practise',
    tip: 'Return each finger to its home key. Aim for a smooth rhythm.',
    lines: [sample],
    limit,
  });
}

// Imported from the original Typing Challenge. Optional practice, not course requirements.
const legacyPassages = [
  {
    "name": "Home-row basics",
    "stage": "KS3",
    "lines": [
      "asdf jkl; asdf jkl; asdf jkl;",
      "sad lad flask; ask a dad;",
      "all lads fall; ask a lass;",
      "jads fads; a sad lad;",
      "add a salad; ask dad;"
    ]
  },
  {
    "name": "Short common words",
    "stage": "KS3",
    "lines": [
      "the and you can type with care",
      "read the words and take your time",
      "this small task builds steady skill",
      "short words help me type well",
      "keep your eyes on the screen"
    ]
  },
  {
    "name": "Sentences",
    "stage": "KS3",
    "lines": [
      "The computer is ready for the next lesson.",
      "I will check the spelling before I finish.",
      "Practise slowly until your typing is accurate.",
      "A clear sentence includes capital letters.",
      "Good habits help you work confidently."
    ]
  },
  {
    "name": "Capital letters",
    "stage": "KS3",
    "lines": [
      "My School Is KNGS and I Like Computing.",
      "Python Uses Variables and Functions.",
      "We Learn About Data, Networks and Code.",
      "Careful Typing Builds Accuracy and Speed.",
      "Today I Will Check Every Capital Letter."
    ]
  },
  {
    "name": "Numbers",
    "stage": "KS3",
    "lines": [
      "123 456 789 012 345 678 901",
      "There are 8 bits in 1 byte.",
      "The values are 12, 24, 36 and 48.",
      "Room 204 has 28 computers.",
      "The total is 100 after adding 40 and 60."
    ]
  },
  {
    "name": "Punctuation",
    "stage": "KS3",
    "lines": [
      "Wait, check: is the answer correct?",
      "Why did it stop? Try again!",
      "Use commas, full stops, and colons.",
      "Remember: a list can include 1, 2, 3.",
      "She asked, 'What is the result?'"
    ]
  },
  {
    "name": "Computer Science terms",
    "stage": "KS3",
    "lines": [
      "Binary numbers use zeros and ones.",
      "An algorithm is a clear set of steps.",
      "A network connects devices together.",
      "A variable stores a value in memory.",
      "An operating system manages resources."
    ]
  },
  {
    "name": "GCSE terminology",
    "stage": "GCSE",
    "lines": [
      "The CPU executes the fetch-decode-execute cycle.",
      "RAM is volatile and ROM is non-volatile.",
      "Encryption protects data during transmission.",
      "A firewall filters incoming network traffic.",
      "Secondary storage retains data without power."
    ]
  },
  {
    "name": "Code symbols 1",
    "stage": "GCSE",
    "lines": [
      "print(\"Hello KNGS\")",
      "score = 10 + 5",
      "if age >= 16:",
      "for i in range(5):",
      "total = (a + b) * 2"
    ]
  },
  {
    "name": "Code symbols 2",
    "stage": "GCSE",
    "lines": [
      "while count < 10:",
      "data = [2, 4, 6, 8]",
      "def square(x):",
      "return x * x",
      "result = scores[0]"
    ]
  },
  {
    "name": "Functions and logic",
    "stage": "GCSE",
    "lines": [
      "def add(a, b): return a + b",
      "if ready and not paused:",
      "for item in items: print(item)",
      "value = int(input('Number: '))",
      "print(len('computer'))"
    ]
  },
  {
    "name": "Longer explanations",
    "stage": "GCSE",
    "lines": [
      "A Boolean expression evaluates to either True or False.",
      "Binary search requires a sorted list before it can start.",
      "A syntax error prevents code from being parsed correctly.",
      "Validation checks that data meets the expected rules.",
      "Each iteration of a loop repeats a defined set of instructions."
    ]
  },
  {
    "name": "Advanced coding",
    "stage": "A Level",
    "lines": [
      "class Student: def __init__(self, name):",
      "items = {1: 'one', 2: 'two'}",
      "lambda x: x * x",
      "result = [x for x in range(10) if x % 2 == 0]",
      "def gcd(a, b): return gcd(b, a % b) if b else a"
    ]
  },
  {
    "name": "Data structures",
    "stage": "A Level",
    "lines": [
      "A stack uses last-in-first-out ordering.",
      "A queue uses first-in-first-out ordering.",
      "A binary search tree stores ordered nodes.",
      "Hash tables map keys to storage locations.",
      "Linked lists connect nodes through references."
    ]
  },
  {
    "name": "Extended challenge",
    "stage": "A Level",
    "lines": [
      "An efficient algorithm uses appropriate data structures and avoids unnecessary operations.",
      "Time complexity describes how operation counts grow as the input size increases.",
      "The processor retrieves instructions from memory and executes them using its registers.",
      "Networks divide messages into packets that can travel across different routes.",
      "Object-oriented programming groups attributes and methods into reusable classes."
    ]
  }
];
function passageOptions(){
 const g=legacyPassages[Number($('passageGroup').value)];
 $('passagePick').innerHTML=g.lines.map((_,i)=>'<option value="'+i+'">Passage '+(i+1)+'</option>').join('');
 passagePreview();
}
function passagePreview(){
 const g=legacyPassages[Number($('passageGroup').value)];
 $('passagePreview').textContent=g.lines[Number($('passagePick').value)];
}
function passageRun(all=false){
 const g=legacyPassages[Number($('passageGroup').value)];
 const lines=all?g.lines:[g.lines[Number($('passagePick').value)]];
 if(!lines.every(validate))return;
 start({type:'practice',name:g.name,tag:g.stage+' · Computing passages',tip:'Focus on first-try accuracy and return your fingers to the home row.',lines});
}
function passageBox(){
 return '<section class="card"><h2>Computing passage challenge</h2><p>75 passages across 15 levels, from home-row basics to A Level programming. Optional practice contributes to your typing statistics without changing the 60-lesson course.</p><label>Level<select id="passageGroup" onchange="passageOptions()">'+legacyPassages.map((g,i)=>'<option value="'+i+'">'+(i+1)+'. '+esc(g.name)+' · '+esc(g.stage)+'</option>').join('')+'</select></label><label>Passage<select id="passagePick" onchange="passagePreview()">'+legacyPassages[0].lines.map((_,i)=>'<option value="'+i+'">Passage '+(i+1)+'</option>').join('')+'</select></label><p id="passagePreview">'+esc(legacyPassages[0].lines[0])+'</p><div class="row"><button class="primary" onclick="passageRun()">Start passage</button><button onclick="passageRun(true)">Practise all five</button></div></section>';
}

function practice() {
  let w = weak().join('');
  $('main').innerHTML =
    title('Practice zone', 'Work on your technique', 'Choose a drill, or set your own practice text.') +
    `<div class="grid"><section class="card"><h2>Tricky keys</h2><p>${w ? 'Your least accurate keys are selected below.' : 'Enter any keys you want to practise. Try F and J first.'}</p><label>Target keys<input id="letters" value="${esc(w || 'fj')}" maxlength="16"></label>
 <label>Time<select id="length"><option value="0">Untimed</option><option value="30">30 seconds</option><option value="120">2 minutes</option></select></label>
 <button class="primary" onclick="drill(clean($('letters').value).replaceAll(' ',''),+$('length').value)">Start drill →</button></section>
 <section class="card"><h2>Keyboard drills</h2><p>Choose a group of keys to explore with the hand guide.</p><div class="stack">${['asdfghjkl;', 'qwertyuiop', 'zxcvbnm', '1234567890'].map((s, i) => `<button onclick="drill('${s}')">${['Home row', 'Top row', 'Bottom row', 'Number row'][i]} →</button>`).join('')}</div></section></div>` +
    passageBox() + customBox();
}
function customBox() {
  return `<section class="card"><h2>Custom text</h2><p>Paste a passage or definition here. Line breaks become spaces. Leave out personal information.</p>
 <textarea id="custom" maxlength="3000" rows="4" aria-label="Custom practice text" placeholder="Enter your passage here">${esc(custom)}</textarea>
 <div class="row"><button onclick="customRun(0)">Untimed practice</button><button onclick="customRun(60)">1 minute</button><button onclick="customRun(300)">5 minutes</button></div></section>`;
}
function customRun(limit) {
  custom = clean($('custom').value);
  if (!validate(custom)) return;
  start({
    type: 'practice',
    limit,
    name: 'Custom text',
    tag: 'Practice',
    tip: 'Follow the text accurately. Custom practice does not earn speed awards.',
    lines: [custom],
  });
}
function speed() {
  $('main').innerHTML =
    title(
      'Speed test',
      'Set your personal best',
      'For a baseline, try one minute of everyday English. Repeat the same test to measure your improvement.',
    ) +
    `<section class="card"><div class="grid"><label>Passage<select id="topic">${options(Object.keys(tests))}</select></label>
 <label>Duration<select id="duration"><option value="30">30 seconds</option><option selected value="60">1 minute</option><option value="120">2 minutes</option><option value="300">5 minutes</option></select></label></div>
 <p>Every test suggests a starting lesson. The clock starts on your first character and keeps running if you leave the tab.</p><button class="primary" onclick="beginTest(+$('topic').value,+$('duration').value)">Take the test →</button></section>
 <section class="card"><h2>Speed awards</h2><p>Meet both targets in a timed test to earn a certificate.</p><div class="badges">${ranks.map(([n, w, a]) => `<div>${icon('trophy')}<b>${n}</b><small>${w} WPM · ${a}%</small></div>`).join('')}</div></section>` +
    customBox();
}
function beginTest(i, limit) {
  const category = Object.keys(tests)[i];
  start({
    type: 'test',
    category,
    limit,
    name: category,
    tag: 'Speed test · ' + limit + ' seconds',
    tip: 'Correct each mistake by pressing the right key. Only your first attempt counts towards accuracy.',
    lines: [tests[category]],
  });
}
function chart(k, caption, max) {
  const h = profile.history.slice(-15);
  return `<div><h3>${caption}</h3><div class="chart">${h.map((m) => `<div style="height:${Math.max(3, (80 * m[k]) / max)}%" title="${m.category} · ${m.seconds}s"><b>${m[k]}</b></div>`).join('')}</div></div>`;
}
function progress() {
  let h = profile.history,
    last = h.at(-1),
    w = weak(),
    items = Object.entries(profile.keys);
  function handScore(left) {
    let a = 0,
      b = 0;
    items.forEach(([k, [x, y]]) => {
      if (k !== ' ' && keyInfo(k).f < 5 === left) {
        a += x;
        b += y;
      }
    });
    return b ? Math.floor((a * 100) / b) + '%' : 'No attempts';
  }
  const badges = [
    ['Perfect precision', Object.values(profile.done).some((m) => m.accuracy === 100)],
    ['Home row hero', rows.slice(0, 15).every((_, i) => profile.done[i]?.accuracy >= 95)],
    ['No peeking', profile.blind],
    ['Marathon typist', profile.count >= 10000],
    ['Python pro', [55, 56, 57].every((i) => profile.done[i])],
    ['Personal best', profile.personal],
  ];
  $('main').innerHTML =
    title(
      'Your learning record',
      'My progress',
      'Saved in this browser. Download a copy to carry on at another computer.',
    ) +
    `<section class="card">${stats([
      [done() + '/60', 'Lessons complete'],
      [Math.round(profile.seconds / 60) + ' min', 'Active practice'],
      [profile.count, 'Characters typed'],
      [Math.max(0, ...h.map((m) => m.wpm)), 'Best test WPM'],
    ])}
 <div class="row">${courseAward() ? '<button class="primary" onclick="certificate(true)">Course certificate</button>' : ''}${bestAward() ? '<button class="primary" onclick="certificate(false)">' + bestAward().rank + ' certificate</button>' : ''}<button onclick="report()">Print report</button><button onclick="storageMenu()">Save &amp; load</button></div>
 <p>Earn a star in every lesson to unlock your course certificate. Speed awards are separate.</p></section>
 <section class="card"><h2>Keyboard accuracy</h2><p>Left hand · ${handScore(true)} &nbsp; Right hand · ${handScore(false)}. Hover over a key for its results.</p>${keyboard(true)}
 <p>Green 95%+ · Amber 85–94% · Red below 85% · Grey untried</p>${w.length ? `<button onclick="go(1)">Practise ${esc(w.join(', '))} →</button>` : ''}</section>
 <section class="card"><h2>Speed tests</h2>${
   last
     ? `<p>First test · ${h[0].wpm} WPM at ${h[0].accuracy}% &nbsp; Latest · ${last.wpm} WPM at ${last.accuracy}%</p>
 <div class="grid">${chart('wpm', 'Words per minute', Math.max(1, ...h.map((m) => m.wpm)))}${chart('accuracy', 'Accuracy (%)', 100)}</div><p>${h.length === 1 ? 'One test so far.' : 'Last ' + Math.min(h.length, 15) + ' tests, oldest first.'} Different tests vary in difficulty.</p>`
     : '<p>Take a speed test to start tracking your results.</p>'
 }
 <button onclick="go(2)">Speed test →</button></section><section class="card"><h2>Achievements</h2><div class="badges">${badges.map(([n, b]) => `<div class="${b ? '' : 'locked'}">${icon('trophy')}<b>${n}</b><small>${b ? 'Earned' : 'In progress'}</small></div>`).join('')}</div></section>`;
}
function report() {
  $('paper').innerHTML =
    title(
      'KNGS · Touch Typing Lab',
      'Progress report',
      new Date().toLocaleDateString('en-GB') + '     Name _____________________________',
    ) +
    stats([
      [done() + '/60', 'Lessons'],
      [profile.count, 'Characters'],
      [Math.round(profile.seconds / 60), 'Minutes'],
      [Math.max(0, ...profile.history.map((x) => x.wpm)), 'Best test WPM'],
    ]) +
    `<h2>First-try accuracy</h2><table><tr><th>Unit</th>${[1, 2, 3, 4, 5].map((i) => '<th>Lesson ' + i + '</th>').join('')}</tr>${units.map((u, i) => '<tr><td>' + u + '</td>' + [0, 1, 2, 3, 4].map((j) => '<td>' + (profile.done[i * 5 + j] ? profile.done[i * 5 + j].accuracy + '%' : '·') + '</td>').join('') + '</tr>').join('')}</table><h3>WWW</h3><p>${Object.values(profile.done).filter((m) => m.accuracy >= 95).length} lessons mastered at 95% accuracy or higher.</p><h3>HTI</h3><p>${weak().length ? 'Practise the keys ' + esc(weak().join(', ')) + ' in a targeted drill.' : 'Repeat a one-minute test and aim for steady accuracy.'}</p><div style="border:1px solid;width:30mm;height:30mm;text-align:center;margin-left:auto">Teacher Seen</div>`;
  printPage();
}
function storageMenu() {
  modal(
    'Save & load',
    `<p>This browser saves one learner at a time. Download your file before switching computers or users. On a shared browser, clear your progress when you leave.</p>
 <button class="primary" onclick="download(new Blob([JSON.stringify(profile)],{type:'application/json'}),'Typing-progress.json')">Download progress</button>
 <label>Load a saved progress file<input type="file" id="load" accept=".json"></label>
 <button onclick="if(confirm('Clear this browser’s typing progress? Download a copy first if you need it.')){profile=empty();custom='';save();go(0)}">Clear this browser’s progress</button>`,
  );
  $('load').onchange = async (e) => {
    let f = e.target.files[0];
    if (!f) return;
    try {
      let data = await readProgress(f);
      if (
        confirm('Replace your current progress with ' + Object.keys(data.done).length + ' saved lessons?')
      ) {
        profile = data;
        custom = '';
        save();
        go(0);
      }
    } catch {
      alert('This is not a valid Touch Typing Lab file.');
    }
  };
}
async function readProgress(file) {
  if (file.size > 5000000) throw Error();
  let d = JSON.parse(await file.text());
  const valid = (x, max = Number.MAX_SAFE_INTEGER) => Number.isSafeInteger(x) && x >= 0 && x <= max;
  const result = (x) =>
    x && valid(x.accuracy, 100) && valid(x.wpm) && valid(x.seconds) && valid(x.date, 8640000000000000);
  const dict = (x) => x && Object.getPrototypeOf(x) === Object.prototype;
  if (
    d.version !== 1 ||
    !valid(d.current, 59) ||
    !valid(d.count) ||
    !valid(d.seconds) ||
    !dict(d.done) ||
    !dict(d.keys) ||
    !dict(d.games) ||
    !Object.entries(d.done).every(
      ([k, v]) => String(+k) === k && valid(+k, 59) && result(v) && v.accuracy >= 85,
    ) ||
    !Object.entries(d.keys).every(
      ([k, v]) => keyMap.has(k) && Array.isArray(v) && valid(v[1]) && v[1] > 0 && valid(v[0], v[1]),
    ) ||
    !Object.entries(d.games).every(([k, v]) => /^[0-5]$/.test(k) && valid(v)) ||
    !Array.isArray(d.history) ||
    !d.history.every(
      (v) => result(v) && Object.keys(tests).includes(v.category) && [30, 60, 120, 300].includes(v.seconds),
    ) ||
    (d.finished !== undefined && !valid(d.finished, 8640000000000)) ||
    (d.finalAccuracy !== undefined && !valid(d.finalAccuracy, 100))
  )
    throw Error();
  return d;
}
function teacher() {
  $('main').innerHTML =
    title(
      'Teacher area',
      'Set a class activity',
      'Share a lesson link or demonstrate the finger movements on the board. Demonstrations do not count towards your progress.',
    ) +
    `<section class="card"><h2>Lesson links</h2><label>Choose a lesson<select id="pick" onchange="makeLink()">${options(
      rows.map(([n], i) => num(i + 1) + ' · ' + n),
      profile.current,
    )}</select></label>
 <label>First-try target<select id="goal" onchange="makeLink()"><option>85</option><option>90</option><option>95</option></select></label>
 <input id="url" aria-label="Lesson link" readonly><div class="row"><button class="primary" onclick="copyUrl()">Copy link</button><button onclick="lesson(+$('pick').value,true)">Demonstrate</button></div></section>
 <section class="card"><h2>Five-minute Do Now</h2><p>Generate a practice passage for the selected unit. Pupils can repeat it for five minutes.</p><button onclick="starter()">Generate starter</button><div id="starter"></div></section>
 <section class="card"><h2>Baseline and final assessment</h2><p>Run the same one-minute test at the start and end of the course. Compare the two results in My progress.</p><button onclick="page='Speed test';rail();beginTest(0,60)">One-minute assessment</button></section>` +
    customBox() +
    `<section class="card"><h2>Course certificate</h2><p>Students choose their teacher when they finish all 60 lessons. You can preview both styles here.</p><button onclick="sampleAward()">Preview certificate</button></section>
 <section class="card"><h2>Class results</h2><p>Select downloaded progress files together. Use filenames to identify pupils. Results are self-reported and stay in this tab.</p>
 <input aria-label="Progress files" type="file" multiple accept=".json" id="batch"><div id="results"></div></section>`;
  makeLink();
  $('batch').onchange = async (e) => {
    let files = Array.from(e.target.files),
      out = '';
    for (const f of files) {
      out += '<tr><td>' + esc(f.name) + '</td>';
      try {
        const d = await readProgress(f),
          m = d.history.at(-1);
        out += `<td>${Object.keys(d.done).length}/60</td><td>${m?.wpm ?? '·'}</td><td>${m ? m.accuracy + '%' : '·'}</td><td>${esc(weak(d.keys).join(', '))}</td>`;
      } catch {
        out += '<td colspan="4">Invalid file</td>';
      }
      out += '</tr>';
    }
    if ($('results'))
      $('results').innerHTML =
        '<table><tr><th>File</th><th>Lessons</th><th>Latest WPM</th><th>Accuracy</th><th>Practise</th></tr>' +
        out +
        '</table>';
  };
}
function makeLink() {
  let url = new URL(location.href);
  url.search = '';
  url.hash = '';
  url.searchParams.set('lesson', 1 + Number($('pick').value));
  url.searchParams.set('target', $('goal').value);
  $('url').value = url.href;
}
async function copyUrl() {
  const box = $('url');
  box.select();
  try {
    await navigator.clipboard.writeText(box.value);
    box.previousElementSibling.querySelector('select').blur();
    box.nextElementSibling.firstChild.textContent = 'Copied ✓';
    setTimeout(() => {
      box.nextElementSibling.firstChild.textContent = 'Copy link';
    }, 2000);
  } catch {
    alert('The link is selected. Press Ctrl+C to copy.');
  }
}
function starter() {
  const n = +$('pick').value,
    s = rows
      .slice(n - (n % 5), n + 1)
      .map((r) => r[2 + Math.floor(Math.random() * 4)])
      .join(' ');
  $('starter').innerHTML = `<p>${esc(s)}</p><button id="start5">Start 5 minutes</button>`;
  $('start5').onclick = () =>
    start({
      type: 'practice',
      limit: 300,
      name: 'Do Now',
      tag: '5 minutes',
      tip: 'Repeat this passage with care.',
      lines: [s],
    });
}
document.addEventListener('click', (e) => {
  if (run && !$('pop').open && e.target.closest('button') && $('line'))
    $('line').focus({ preventScroll: true });
});
document.addEventListener('DOMContentLoaded', () => {
  theme();
  const l = Number(new URLSearchParams(location.search).get('lesson'));
  go(0, l >= 1 && l <= 60 && Number.isInteger(l) ? l - 1 : profile.current);
  if (!l && done() === 60) go(4);
  if (new URLSearchParams(location.search).get('practice') === 'passages') { go(1); $('passageGroup')?.focus(); }
  if (new URLSearchParams(location.search).get('preview') === 'certificate') {
    go(5);
    sampleAward();
  }
});
