'use strict';
// Original freehand lettering, drawn as paths for predictable printing without external fonts.
const flourishes = {
  'Mr Willis': [
    'M12 79 C33 43 46 7 52 11 S39 57 38 67 Q66 17 76 12 C83 6 54 90 67 79 L85 52 Q90 44 84 65 Q97 42 103 50 Q106 53 114 47',
    'M133 32 C112 53 143 68 134 84 C140 88 180 25 188 13 C171 47 160 95 174 79 C190 57 216 5 245 8 C259 11 217 40 208 50 C194 71 192 88 221 56 C272 -7 256 0 249 8 Q208 103 245 65 C293 13 297 -16 279 11 C240 80 252 88 280 58 Q263 89 292 65 C304 53 326 46 321 54 C317 59 303 54 308 63 C332 84 275 94 292 81 Q317 71 351 67',
    'M214 37 l4 -4 M287 43 l4 -4 M56 103 Q211 74 359 88 Q268 89 190 108',
  ],
  'Mr Goddard': [
    'M7 69 Q38 22 45 20 Q49 22 29 65 Q71 7 69 22 Q39 84 63 64 L79 47 L71 65 Q85 42 95 50 L102 48',
    'M170 32 C196 -9 105 20 103 72 C102 102 161 74 167 48 Q155 113 123 110 C95 107 147 53 209 48 M193 49 C180 38 158 82 184 69 Q204 44 187 49 Q183 62 208 54',
    'M226 49 C213 36 186 81 212 67 Q226 62 255 7 C250 0 214 76 230 69 C244 65 253 42 265 49 C245 39 227 83 256 64 Q277 33 291 4 Q253 83 278 63 C305 39 298 46 302 49 Q290 39 275 63 Q272 83 301 49 Q289 81 320 51 L313 63 Q327 46 336 51 Q343 55 352 48 Q336 45 332 60 Q326 84 356 53 Q390 1 385 4 Q340 82 368 65 L405 48',
    'M76 95 C137 80 293 74 403 80 Q287 81 221 94',
  ],
};
function sign(ctx, teacher, x, y) {
  ctx.save();
  ctx.translate(x - 183, y - 46);
  ctx.rotate(-0.045);
  ctx.scale(teacher === 'Mr Willis' ? 1 : 0.92, 0.93);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.strokeStyle = '#143a78';
  flourishes[teacher].forEach((s, i) => {
    ctx.lineWidth = i === flourishes[teacher].length - 1 ? 2.1 : 3.3;
    ctx.stroke(new Path2D(s));
  });
  ctx.restore();
}
function drawAward(canvas, student, teacher, award) {
  const c = canvas.getContext('2d');
  canvas.width = 2880;
  canvas.height = 2036;
  c.scale(1.44, 1.44);
  const navy = '#0c2448',
    ink = '#122f5a',
    bronze = '#936219',
    paper = '#fffcf3';
  const gold = c.createLinearGradient(180, 0, 1800, 450);
  ['#b77d24', '#f8df96', '#bc8a35', '#fbe5a5', '#ad7425'].forEach((v, i) => gold.addColorStop(i / 4, v));
  function box(x, y, w, h, col) {
    c.fillStyle = col;
    c.fillRect(x, y, w, h);
  }
  function label(
    s,
    y,
    size,
    colour = ink,
    font = 'Arial',
    weight = 'normal',
    x = 1000,
    width = 1600,
    spacing = 0,
  ) {
    c.fillStyle = colour;
    c.font = weight + ' ' + size + 'px ' + font;
    c.textAlign = 'center';
    c.letterSpacing = spacing + 'px';
    while (c.measureText(s).width > width && size > 18) {
      size--;
      c.font = weight + ' ' + size + 'px ' + font;
    }
    c.fillText(s, x, y, width);
    c.letterSpacing = '0px';
  }
  function ring(x, y, r, fill) {
    c.beginPath();
    c.arc(x, y, r, 0, 2 * Math.PI);
    c.fillStyle = fill;
    c.fill();
  }
  box(0, 0, 2000, 1414, navy);
  for (let i = 0; i < 2; i++) {
    c.lineWidth = i ? 2 : 5;
    c.strokeStyle = gold;
    c.strokeRect(22 + i * 13, 22 + i * 13, 1956 - i * 26, 1370 - i * 26);
  }
  box(54, 54, 1892, 1306, paper);
  for (const x of [0, 2000])
    for (const y of [0, 1414]) {
      c.save();
      c.translate(x, y);
      c.scale(x ? -1 : 1, y ? -1 : 1);
      c.beginPath();
      c.moveTo(50, 50);
      c.lineTo(350, 50);
      c.lineTo(50, 270);
      c.fillStyle = navy;
      c.fill();
      c.strokeStyle = gold;
      c.lineWidth = 2;
      for (let n = 0; n < 24; n++) {
        c.beginPath();
        c.moveTo(55 + 11 * n, 54);
        c.quadraticCurveTo(70, 70, 54, 255 - 8 * n);
        c.stroke();
      }
      c.restore();
    }
  c.strokeStyle = '#bd8e3b';
  c.lineWidth = 2;
  c.strokeRect(85, 85, 1830, 1244);
  // Fine interlaced rosette behind the central seal.
  function seal(x, y, rad) {
    c.save();
    c.translate(x, y);
    c.strokeStyle = bronze;
    c.lineWidth = 1.2;
    for (let j = 0; j < 30; j++) {
      c.rotate(Math.PI / 30);
      c.beginPath();
      c.ellipse(0, 0, rad, rad * 0.71, 0, 0, Math.PI * 2);
      c.stroke();
    }
    ring(0, 0, rad * 0.82, gold);
    ring(0, 0, rad * 0.75, navy);
    ring(0, 0, rad * 0.65, '#eaca7e');
    ring(0, 0, rad * 0.63, navy);
    c.restore();
  }
  seal(1000, 220, 106);
  label('KNGS', 234, 37, '#ffe19a', 'Georgia, serif', 'bold');
  label('KINGS NORTON GIRLS’ SCHOOL', 373, 31, navy, 'Arial', 'bold', 1000, 1450, 8);
  label('Certificate of ' + (award.course ? 'Completion' : 'Achievement'), 507, 107, navy, 'Georgia, serif');
  for (let s of [-1, 1]) {
    box(s < 0 ? 465 : 1245, 569, 290, 2, gold);
  }
  label('PRESENTED TO', 580, 25, bronze, 'Arial', 'bold', 1000, 480, 6);
  label(student, 737, 116, ink, 'Georgia, serif', 'italic', 1000, 1550);
  box(305, 780, 1390, 3, gold);
  label(
    award.course
      ? 'for completing all 60 lessons of the KNGS Touch Typing Lab'
      : 'for achieving the ' + award.rank + ' standard in the KNGS Touch Typing Lab',
    856,
    42,
    ink,
    'Georgia, serif',
  );
  label(
    award.course
      ? '12 UNITS     •     60 LESSONS     •     ' + award.accuracy + '% FIRST-TRY ACCURACY'
      : award.wpm +
          ' WPM     •     ' +
          award.accuracy +
          '% FIRST-TRY ACCURACY     •     ' +
          award.seconds +
          ' SECONDS',
    936,
    29,
    bronze,
    'Arial',
    'bold',
    1000,
    1600,
    3,
  );
  seal(1000, 1130, 144);
  for (const s of [-1, 1]) {
    c.save();
    c.translate(1000, 1130);
    c.scale(s, 1);
    for (let i = 0; i < 12; i++) {
      let a = i * 0.187 - 0.96;
      c.save();
      c.translate(Math.cos(a) * 177, Math.sin(a) * 164);
      c.rotate(a - 1.05);
      c.beginPath();
      c.ellipse(0, 0, 26, 8, 0, 0, Math.PI * 2);
      c.fillStyle = '#c49647';
      c.fill();
      c.restore();
    }
    c.restore();
  }
  label('★', 1134, 84, '#ffe19a', 'Georgia, serif');
  label('TYPING', 1176, 22, '#ffe19a', 'Arial', 'bold', 1000, 165, 3);
  sign(c, teacher, 1500, 1115);
  label(
    new Date(award.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }),
    1136,
    39,
    ink,
    'Georgia, serif',
    'normal',
    505,
  );
  for (const x of [505, 1500]) box(x - 230, 1182, 460, 2, gold);
  label('DATE AWARDED', 1235, 23, bronze, 'Arial', 'bold', 505, 510, 4);
  label(teacher.toUpperCase() + '  •  COMPUTER SCIENCE', 1235, 21, bronze, 'Arial', 'bold', 1500, 570, 2);
}
function certificate(course) {
  const award = course ? courseAward() : bestAward();
  if (!award) return;
  modal(
    'Your certificate',
    `<form id="certForm"><p>${course ? 'All 60 lessons complete.' : 'You earned the ' + award.rank + ' award.'} Choose your teacher for the handwritten-style sign-off. Your name stays on this screen and the certificate.</p>
 <label>Your name<input required autocomplete="off" maxlength="60" id="student" placeholder="Name to appear on your certificate"></label>
 <fieldset><legend>Who is your teacher?</legend><div class="row">${Object.keys(flourishes)
   .map((t) => `<label class="choice"><input type="radio" name="teacher" required value="${t}"> ${t}</label>`)
   .join('')}</div></fieldset>
 <canvas id="award" hidden aria-label="Certificate preview"></canvas>
 <div class="row"><button class="primary" type="submit">Download certificate</button><button type="button" id="printAward" disabled>Print / Save PDF</button></div></form>`,
  );
  const form = $('certForm'),
    canvas = $('award');
  function preview() {
    let name = $('student').value.trim().replace(/\s+/g, ' '),
      teacher = form.elements.teacher.value;
    $('student').setCustomValidity(name ? '' : 'Enter your name.');
    canvas.hidden = $('printAward').disabled = !(teacher && name);
    if (!canvas.hidden) drawAward(canvas, name, teacher, award);
  }
  form.oninput = preview;
  form.onsubmit = (e) => {
    e.preventDefault();
    preview();
    if (!canvas.hidden)
      canvas.toBlob((b) => download(b, 'KNGS-Touch-Typing-' + (course ? 'Completion' : award.rank) + '.png'));
  };
  $('printAward').onclick = () => {
    $('paper').innerHTML = '<img alt="Certificate">';
    let img = $('paper').firstChild;
    img.onload = () => printPage(true);
    img.src = canvas.toDataURL();
  };
}
function sampleAward() {
  modal(
    'Course certificate preview',
    `<p>Sample pupil and result. Select a teacher to compare the two sign-offs.</p><div class="row"><button id="willis">Mr Willis</button><button id="goddard">Mr Goddard</button></div><canvas id="award" aria-label="Sample course certificate"></canvas>`,
  );
  function show(name) {
    $('willis').className = name === 'Mr Willis' ? 'primary' : '';
    $('goddard').className = name === 'Mr Goddard' ? 'primary' : '';
    drawAward($('award'), 'Sample Student', name, { course: true, accuracy: 97, date: Date.now() });
  }
  $('willis').onclick = () => show('Mr Willis');
  $('goddard').onclick = () => show('Mr Goddard');
  show('Mr Willis');
}
