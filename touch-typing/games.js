'use strict';
const games = [
  ['Key Drop', 'Catch each letter before it reaches the floor.'],
  ['Typing Racer', 'Finish the words to drive past the pace car.'],
  ['Word Blast', 'Clear the approaching asteroids by typing their words.'],
  ['Keyboard Quest', 'Follow the route and light up all eight islands.'],
  ['Rhythm Keys', 'Tap the key as it meets the gold beat line.'],
  ['Code Breaker', 'Open the vault by completing four lines of code.'],
];
function gamePool() {
  const last = Math.max(0, ...Object.keys(profile.done).map(Number));
  const letters = new Set(
    rows
      .slice(0, last + 1)
      .flatMap((r) => r.slice(2))
      .join('')
      .toLowerCase()
      .replace(/[^a-z]/g, ''),
  );
  const words = [
    ...new Set(
      (
        rows
          .slice(0, last + 1)
          .flatMap((r) => r.slice(2))
          .join(' ') +
        ' ' +
        tests['Common words']
      )
        .toLowerCase()
        .split(/[^a-z]+/)
        .filter((w) => w.length >= 2 && w.length <= 8 && [...w].every((c) => letters.has(c))),
    ),
  ];
  return { letters: [...letters], words };
}
function arcade() {
  $('main').innerHTML =
    title(
      'Arcade',
      'Typing games',
      'The first five games use letters from your course so far. Code Breaker is an extra challenge with programming symbols.',
    ) +
    `<label>Difficulty<select id="difficulty"><option>Relaxed</option><option>Standard</option><option>Fast</option></select></label><div class="gameGrid">${games.map(([name, tip], i) => `<section class="card"><div class="poster p${i}">${art(i, 0, 0.3)}</div><h2>${name}</h2><p>${tip}</p><div class="between"><button class="primary" onclick="play(${i},$('difficulty').selectedIndex)">Play</button><small>Best · ${profile.games[i] || 0}</small></div></section>`).join('')}</div>`;
}
function car(x, y, colour) {
  return `<g transform="translate(${x} ${y})"><rect x="-32" y="-13" width="64" height="26" rx="9" fill="${colour}"/><path d="M-17 -13L-10 -26H9L21 -13" fill="${colour}"/><path d="M-12 -14L-7 -23H7L15 -14" fill="#173657"/><circle cx="-18" cy="12" r="8"/><circle cx="18" cy="12" r="8"/><path d="M23 -4h9" stroke="white" stroke-width="5"/></g>`;
}
function art(i, step, t, word = 'F') {
  let sky = Array.from(
    { length: 35 },
    (_, j) =>
      `<circle cx="${(j * 193) % 600}" cy="${(j * 73) % 194}" r="${(j % 3) + 1}" fill="#fff" opacity=".45"/>`,
  ).join('');
  let tile = (x, y, v) =>
    `<rect x="${x - 25}" y="${y - 24}" width="50" height="50" rx="11" fill="#fcd36e"/><text x="${x}" y="${y + 11}" text-anchor="middle" fill="#102952" font-size="33" font-weight="700">${esc(v)}</text>`;
  let img = [
    sky +
      '<path stroke="#9ce4f5" stroke-width="4" d="M35 186H565"/>' +
      tile(95 + ((step * 137 + 213) % 410), 25 + t * 135, word.toUpperCase()),
    `<path d="M0 60L105 15L180 50L340 10L600 70" fill="#4d84a2"/><path d="M0 60H600V200H0Z" fill="#233c58"/><path d="M0 128H600" stroke="white" stroke-width="4" stroke-dasharray="20 14"/><path d="M555 55V200" stroke="white" stroke-width="12" stroke-dasharray="10 6"/>${car(56 + t * 495, 92, '#80ccef')}${car(56 + step * 49.5, 165, '#fbc447')}`,
    sky +
      `<g transform="translate(300 100) scale(${0.5 + 1.35 * t})"><path d="M-70 0L-50 -41L10 -56L56 -34L77 13L43 46L-26 48Z" fill="#a58ad6" stroke="#dfc2ff" stroke-width="5"/><circle cx="-35" cy="-17" r="14" fill="#7357ab"/><circle cx="16" cy="20" r="10" fill="#7357ab"/></g>`,
    `<path d="M55 145Q90 -30 230 96T444 87L546 42" stroke="#b5e3e7" stroke-width="6" stroke-dasharray="10 9" fill="none"/>${[
      [55, 145],
      [101, 58],
      [160, 50],
      [230, 96],
      [305, 139],
      [380, 135],
      [444, 87],
      [546, 42],
    ]
      .map(
        ([x, y], j) =>
          `<circle cx="${x}" cy="${y}" r="26" fill="${j <= step ? '#ffca54' : '#64b9af'}" stroke="#f5fff7" stroke-width="5"/><text x="${x}" y="${y + 9}" font-weight="bold" font-size="25" text-anchor="middle">${j + 1}</text>`,
      )
      .join('')}`,
    sky +
      '<path d="M0 100H600" stroke="#a5cdf1" stroke-width="5"/><path d="M480 12V188" stroke="#fbd15c" stroke-width="8"/>' +
      tile(42 + t * 438, 100, word.toUpperCase()),
    `<path d="M240 83V64a60 52 0 0 1 120 0V83" fill="none" stroke="#8ec1de" stroke-width="17"/><rect x="174" y="76" width="252" height="106" rx="22" fill="#129187"/>${[0, 1, 2, 3].map((j) => `<rect x="${195 + 55 * j}" y="100" width="44" height="58" rx="7" fill="${step > j ? '#ffd272' : '#123756'}"/>`).join('')}`,
  ][i];
  return `<svg viewBox="0 0 600 200" aria-hidden="true">${img}</svg>`;
}
function play(i, d) {
  stop();
  const { letters, words } = gamePool(),
    pick = (list) => list[Math.floor(Math.random() * list.length)];
  const length = [16, 10, 10, 8, 16, 4][i];
  const tasks = Array.from({ length }, (_, j) =>
    i === 5 ? rows[55 + j][d + 2] : i === 0 || i === 4 ? pick(letters) : pick(words) || pick(letters),
  );
  run = {
    game: true,
    i,
    d,
    tasks,
    length,
    step: 0,
    pos: 0,
    t0: null,
    elapsed: 0,
    paused: false,
    score: 0,
    lives: 3,
    mark: 0,
    combo: 0,
  };
  $('main').innerHTML =
    title('Arcade', games[i][0], games[i][1]) +
    `<section class="card"><div class="between"><strong id="score"></strong><button id="pause" onclick="pauseToggle()">Pause</button></div><div class="poster p${i}" id="scene"></div><div id="gameWord"></div><p id="status">Press any letter when ready. Then type the highlighted text.</p><button onclick="go(3)">← Arcade</button></section>`;
  gameFrame(0);
  window.scrollTo(0, 0);
}
function gameFrame(t) {
  const r = run,
    w = r.tasks[r.step];
  $('score').textContent =
    `${r.score} points · ${r.step + 1}/${r.length}${[0, 2, 4].includes(r.i) ? ' · ' + r.lives + ' lives' : ''}`;
  $('scene').innerHTML = art(r.i, r.step, t, w);
  $('gameWord').innerHTML =
    `<span class="typed">${esc(w.slice(0, r.pos))}</span><span class="now">${w[r.pos] === ' ' ? '␣' : esc(w[r.pos])}</span>${esc(w.slice(r.pos + 1))}`;
}
function fraction() {
  const r = run,
    time = seconds(),
    dur = [1.7, 1, 0.65][r.d];
  if (r.i === 1) return time / (40 * dur);
  if (r.i === 4) return (time - r.mark) / (1.55 * dur);
  if (r.i === 0 || r.i === 2) return (time - r.mark) / (dur * (1.4 + r.tasks[r.step].length * 0.84));
  return 0;
}
function gameTick() {
  let t = fraction();
  if (t > 1 + (run.i === 4 ? 0.22 : 0)) {
    if (run.i === 1 || --run.lives <= 0) {
      endGame(false);
      return;
    }
    sound(170);
    run.mark = seconds();
    run.pos = 0;
    run.combo = 0;
    $('status').textContent = 'Try again. Watch the timing.';
    t = 0;
  }
  gameFrame(t);
}
function gameInput(c) {
  const r = run;
  if (!r.started) {
    r.started = true;
    r.t0 = performance.now();
    clearInterval(timer);
    timer = setInterval(gameTick, 40);
    $('status').textContent = 'Go!';
    return;
  }
  let w = r.tasks[r.step];
  if (r.i === 4 && Math.abs(fraction() - 1) > 0.22) {
    $('status').textContent = 'Wait for the gold line.';
    sound(160);
    r.combo = 0;
    return;
  }
  if (c !== w[r.pos]) {
    sound(160);
    r.combo = 0;
    r.score = Math.max(0, r.score - 3);
    $('status').textContent = 'Check the next key.';
    return;
  }
  sound(660);
  r.pos++;
  r.combo++;
  r.score += (r.d + 1) * 10 + Math.min(5, r.combo);
  if (r.pos === w.length) {
    r.pos = 0;
    r.step++;
    r.mark = seconds();
    if (r.step === r.length) {
      endGame(true);
      return;
    }
  }
  $('status').textContent = r.combo + ' in a row';
  gameFrame(fraction());
}
function endGame(won) {
  const { i, d, score } = run;
  profile.games[i] = Math.max(profile.games[i] || 0, score);
  save();
  stop();
  sound(won ? 900 : 190);
  $('main').innerHTML =
    title(games[i][0], won ? 'Challenge complete!' : 'Round over') +
    `<section class="card">${stats([
      [score, 'Points'],
      [profile.games[i], 'Personal best'],
    ])}<div class="row"><button class="primary" onclick="play(${i},${d})">Play again</button><button onclick="go(3)">All games</button></div></section>`;
}
