'use strict';
const $ = (id) => document.getElementById(id);
const esc = (s) =>
  String(s).replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' })[c],
  );
const fingerNames = [
  'left little',
  'left ring',
  'left middle',
  'left index',
  'left thumb',
  'right thumb',
  'right index',
  'right middle',
  'right ring',
  'right little',
];
const homes = 'asdf  jkl;';
const keyRows = [
  ['`1234567890-=', '¬!"£$%^&*()_+', '0012336678999', [], ['Backspace', 2]],
  ['qwertyuiop[]', 'QWERTYUIOP{}', '012336678999', ['Tab', 1.5], ['Enter', 1.5]],
  ["asdfghjkl;'#", 'ASDFGHJKL:@~', '012336678999', ['Caps', 1.8], ['↵', 1.2]],
  ['\\zxcvbnm,./', '|ZXCVBNM<>?', '00123366789', ['Shift', 1.35], ['Shift', 2.65]],
  [' ', ' ', '5', ['Ctrl', 2], ['Ctrl', 2]],
];
const keyMap = new Map();
keyRows.forEach(([normal, shifted, ids], r) =>
  [...normal].forEach((base, i) => {
    for (const ch of [base, shifted[i]])
      keyMap.set(ch, { base, row: r, f: +ids[i], shift: ch !== base, id: 'k' + r + '_' + i });
  }),
);
function keyInfo(ch) {
  const info = { ...keyMap.get(ch) };
  if (ch === ' ' && prefs.thumb === 'Left') info.f = 4;
  if (ch?.toLowerCase() === 'b' && prefs.bRight) info.f = 6;
  return info;
}
function keyboard(heat = false) {
  const extra = ([s, w], left) =>
    s
      ? `<div class="key extra" ${s === 'Shift' ? `id="shift${left ? 0 : 1}"` : ''} style="flex:${w}">${s}</div>`
      : '';
  return (
    '<div class="keys" aria-label="UK keyboard">' +
    keyRows
      .map(
        ([n, up, ids, a, b], r) =>
          `<div class="keyrow">${extra(a, true)}${r === 4 ? extra(['Alt', 1.6]) : ''}${[...n]
            .map((c, i) => {
              const { f, id } = keyInfo(c),
                stat = profile.keys[c],
                pct = stat ? (100 * stat[0]) / stat[1] : null;
              const tint = pct === null ? 'grey' : pct >= 95 ? 'green' : pct >= 85 ? 'amber' : 'red';
              return `<div class="key f${f} ${'fj'.includes(c) ? 'bump' : ''} ${heat ? tint : ''}" id="${id}" style="flex:${r === 4 ? 7.8 : 1}" title="${esc(c === ' ' ? 'Space' : c.toUpperCase())} · ${fingerNames[f]}${heat ? ' · ' + (stat ? Math.floor(pct) + '% (' + stat.join('/') + ')' : 'No attempts') : ''}">${r === 4 ? 'Space' : /[a-z]/.test(c) ? c.toUpperCase() : `<small>${esc(up[i])}</small>${esc(c)}`}</div>`;
            })
            .join('')}${r === 4 ? extra(['Alt Gr', 1.6]) : ''}${extra(b, false)}</div>`,
      )
      .join('') +
    '</div>'
  );
}
// Mirror one drawing so both thumbs point inwards. Fingertips and the palm overlap at the joints.
function hand(right) {
  let palm =
    'M32 195 Q33 176 22 156 Q13 139 12 106 L28 93 L43 95 L63 89 L87 94 L103 91 Q106 108 109 121 Q119 114 125 106 Q139 89 149 99 Q154 104 145 117 Q133 135 119 157 Q111 169 99 179 L98 195Z';
  return `<svg class="hand" viewBox="0 0 160 209" aria-hidden="true"><g transform="${right ? 'translate(160 0) scale(-1 1)' : ''}"><path class="skin" d="${palm}"/>${[
    [20, 74, 9, -8],
    [43, 39, 10, -4],
    [68, 23, 10.5, 0],
    [93, 36, 10, 5],
    [141, 106, 9, 34],
  ]
    .map(([x, y, r, rot], i) => {
      let id = right ? 9 - i : i;
      return `<g transform="rotate(${rot} ${x} ${y})"><g id="finger${id}" class="digit f${id}">${i === 4 ? '' : `<path class="skin" d="M${x - r} 112 V${y} a${r} ${r} 0 0 1 ${r * 2} 0 V112"/>`}<circle cx="${x}" cy="${y + 3}" r="${r - 3}"/>${i < 4 ? `<text x="${right ? -x : x}" y="${y + 29}" transform="scale(${right ? -1 : 1} 1)">${homes[id].toUpperCase()}</text>` : ''}</g></g>`;
    })
    .join(
      '',
    )}<path d="M36 193 H95 Q102 193 102 199 V209 H29 V199 Q29 193 36 193" fill="#bccce5"/><path d="M36 199 H95" stroke="#fff" stroke-width="2"/></g></svg>`;
}
function guide() {
  return `<section class="guide card" id="guide"><div class="guidehead"><b>${icon('keyboard')} UK keyboard</b><button onclick="toggleHint()" id="hideKeys">Hide guide</button></div><div id="visual"><div class="hands">${hand(false)}${keyboard()}${hand(true)}</div><div class="hint" id="hint"></div></div></section>`;
}
function light(ch, wrong) {
  if (!$('guide')) return;
  $('visual').hidden = run.hidden;
  $('hideKeys').textContent = run.hidden ? 'Show guide' : 'Hide guide';
  document.querySelectorAll('.lit,.miss,.reach').forEach((el) => el.classList.remove('lit', 'miss', 'reach'));
  if (run.hidden || !ch) return;
  let { f, id, row, shift, base } = keyInfo(ch);
  if (!id) return;
  $(id).classList.add('lit');
  const finger = $('finger' + f);
  finger.classList.add('lit');
  finger.style.setProperty('--dy', (row === 0 ? -10 : row === 1 ? -7 : row === 3 ? 7 : 0) + 'px');
  finger.style.setProperty('--dx', /[ghtybn56]/.test(base) ? '6px' : '0px');
  finger.classList.add('reach');
  if (shift) {
    $('shift' + (f < 5 ? 1 : 0)).classList.add('lit');
    $('finger' + (f < 5 ? 9 : 0)).classList.add('lit');
  }
  let w = keyInfo(wrong);
  if (w.id && w.id !== id) $(w.id).classList.add('miss');
  let use = fingerNames[f] + (ch === ' ' ? '' : ' finger'),
    home = homes[f].toUpperCase();
  $('hint').innerHTML =
    `<kbd class="f${f}">${esc(ch === ' ' ? 'Space' : ch.toUpperCase())}</kbd><b>${shift ? (f < 5 ? 'Right' : 'Left') + ' Shift + ' : ''}${use[0].toUpperCase() + use.slice(1)}</b><span>${ch === ' ' ? 'Tap lightly with your thumb' : base === homes[f] ? 'Rest on ' + home : 'Reach from ' + home + ' and return'}</span>`;
}
