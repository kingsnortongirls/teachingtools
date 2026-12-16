'use strict';

const byId = id => document.getElementById(id);
const diagrams = {
  setup: ['Set up the Pen', 'When the green flag is clicked, erase all, lift the pen, hide the sprite, set the pen size to 6 and choose green.'],
  triangle: ['Draw one triangle', 'Go to x -40, y 46. Point in direction 90. Pen down. Repeat 3 times, moving 80 steps and turning anticlockwise 120 degrees each time. Pen up.'],
  trunk: ['Draw the trunk', 'Choose brown. Go to x -18, y -106. Point in direction 90. Pen down. Repeat twice, moving 36, turning clockwise 90°, moving 42 and turning clockwise 90°. Pen up.'],
  star: ['Draw the star', 'Choose gold. Go to x 0, y 142. Point in direction 162. Pen down. Repeat 5 times, moving 42 and turning clockwise 144° each time. Pen up.'],
  bauble: ['Draw one bauble', 'Set the pen size to 16 and choose red. Go to x -32, y 46. Pen down, move 1 step, then pen up.'],
  snow: ['Add snow', 'Set pen size to 4 and choose light blue. Repeat 40 times. In the loop, go to a random x between -230 and 230 and a random y between -170 and 170, put the pen down, move 1 step and lift the pen.'],
  extension: ['Add an Extension', 'The purple button at the bottom left of the Code tab opens the extension chooser.'],
  pen: ['Choose Pen', 'Select the green Pen tile with the pencil drawing a rainbow.']
};
function diagram(key) {
  const photo = key === 'extension' || key === 'pen';
  const [name, description] = diagrams[key];
  return `<button class="zoom" data-zoom="${key}" aria-label="Enlarge ${name}"><img src="${key}.${photo ? 'png' : 'svg'}" alt="${description}">${photo ? '' : '<small>＋ Enlarge blocks</small>'}</button>`;
}
function blocks(key, tip) {
  return `<h3>${diagrams[key][0]}</h3>${diagram(key)}<p class="note">${tip}</p>`;
}
function preview(pick = false) {
  return `<div class="stage ${pick ? 'pick' : ''}"><div class="stagebar">${pick ? 'Choose a point <output id="coords" aria-live="polite"></output>' : 'Stage preview <button id="replay">▷ Draw again</button>'}</div>
    <svg id="drawing" viewBox="-240 -180 480 360" ${pick ? 'tabindex="0" aria-label="Bauble position. Click or use arrow keys to move the ring."' : 'role="img" aria-label="Expected Scratch drawing at this step"'}></svg></div>`;
}
function quiz(question, choices, correct, feedback) {
  return `<div class="quiz"><strong>${question}</strong><div>${choices.map((choice, i) => `<button data-answer="${i === correct}" data-response="${feedback[i]}">${choice}</button>`).join('')}</div><output aria-live="polite"></output></div>`;
}

const steps = [
  {
    name:'Set up', title:'Add the Pen extension', time:'4 min',
    guide:`<ol>
      <li>Click <b>Open Scratch</b> above. Keep this guide open and switch between the two tabs. Select the cat and open <b>Code</b>.</li>
      <li>Click the purple <b>Add an Extension</b> button in the bottom-left corner. Choose <b>Pen</b>.
        <div class="pictures">${diagram('extension')}<span aria-hidden="true">→</span>${diagram('pen')}</div>
      </li>
      <li>Build the six blocks shown. Start in <b>Events</b> for the green flag. Find <b>hide</b> in Looks and the green blocks in Pen.</li>
      <li>Click the coloured circle in <b>set pen color to</b> and choose a dark green. Click the green flag above the stage.</li>
    </ol>`,
    visual:blocks('setup','Build one connected stack in Scratch. Each new section will snap underneath it.'),
    check:'The cat disappears and the stage is blank. Your hidden sprite can still draw.',
    hint:'If a tutorial covers the editor, close it first. If there are no Motion blocks, select the cat below the stage. For the colour, use the Pen block with a coloured circle. Move the brightness slider down a little for a darker shade.'
  },
  {
    name:'Triangle', title:'Draw the top triangle', time:'6 min',
    guide:`<ol>
      <li>Under your last green block, add <b>go to x: -40 y: 46</b> and <b>point in direction 90</b> from Motion. You’ll start on the left and face right.</li>
      <li>Add <b>pen down</b>, then a <b>repeat 3</b> loop from Control. Put both blue blocks inside it. Move 80 steps and turn <b>anticlockwise ↺</b> by 120°.</li>
      <li>Snap <b>pen up</b> underneath the loop. Click the green flag to run the whole script.</li>
    </ol>${preview()}
    ${quiz('Why does the sprite turn 120° at each corner?', ['360 ÷ 3', '180 ÷ 3', '360 ÷ 4'],0,['Correct. Three equal turns make one full turn of 360°.','That gives the inside angle. The sprite needs to turn through 360° altogether.','That would give four turns for a square. How many sides has your triangle?'])}`,
    visual:blocks('triangle','The orange loop wraps around both blue blocks. The final pen up sits outside it.'),
    check:'You should see one upright green triangle, just above the centre of the stage.',
    hint:'Upside down? Swap the clockwise turn for the anticlockwise one. Only one line? Check that move and turn are both inside repeat and that pen up comes after the loop.'
  },
  {
    name:'Layers', title:'Grow two more triangles', time:'7 min',
    guide:`<ol>
      <li>Right-click the <b>go to x: -40 y: 46</b> block. Select <b>Duplicate</b> and snap the copy below the last pen up. It includes everything below that go to block.</li>
      <li>In the copy, change the two coordinates and the number of steps to match the <b>Middle</b> row. Test it.</li>
      <li>Duplicate the <b>middle</b> go to block and its stack. Work out which three numbers to change for the bottom row.</li>
    </ol>
    <table aria-label="Triangle settings"><thead><tr><th>Layer</th><th>Start x</th><th>Start y</th><th>Move</th></tr></thead>
    <tbody><tr><td>Top</td><td>−40</td><td>46</td><td>80</td></tr><tr><td>Middle</td><td>−60</td><td>−30</td><td>120</td></tr><tr><td>Bottom</td><td>−80</td><td>−106</td><td>160</td></tr></tbody></table>
    <p><b>Think about it.</b> Why is each starting x value half the side length with a minus sign?</p>`,
    visual:'<h3>Check all three layers</h3>'+preview()+'<p class="note">Each triangle starts further left and lower down. Keep the direction, repeat count and turn angle the same.</p><details><summary>Show the original stack</summary><div>'+diagram('triangle')+'</div></details>',
    check:'The green flag draws three overlapping triangles. Their top points line up vertically and there are no lines joining the starting points.',
    hint:'The centre of the stage is x = 0, y = 0. Negative x is left of centre and negative y is below it. A smaller y moves you down. Watch the minus signs on −30 and −106. To centre a 120-step line, start 60 steps left of the centre. If the triangles are joined, check for pen up before each go to.'
  },
  {
    name:'Trunk', title:'Give the tree a trunk', time:'5 min',
    guide:`<ol>
      <li>Below the third triangle, change the pen colour to brown. Start at <b>x = −18, y = −106</b> and face right (90°).</li>
      <li>Put the pen down. Inside <b>repeat 2</b>, draw one short side and one long side. Turn <b>clockwise ↻</b> by 90° after each side.</li>
      <li>Lift the pen after the loop. Test the script using the green flag.</li>
    </ol>${preview()}
    ${quiz('How many move instructions run in this loop?', ['2','4','8'],1,['There are two moves in one pass. Count both passes.','Correct. Two moves in each of two passes draw four sides.','Count only the move blocks. Each pass draws two sides.'])}`,
    visual:blocks('trunk','The trunk is 36 steps wide and 42 steps tall. Its top edge sits on the base of the tree.'),
    check:'A brown rectangle sits centrally below the widest triangle.',
    hint:'If the trunk is inside the tree, check both turn arrows point clockwise. If it starts too far to the right, check for the minus sign before 18.'
  },
  {
    name:'Star', title:'Draw a five-pointed star', time:'4 min',
    guide:`<ol>
      <li>Add a golden yellow pen colour. Keep the pen size at <b>6</b>. Move to <b>x = 0, y = 142</b>.</li>
      <li>Set <b>point in direction</b> to <b>162</b>. This aims the first line down and slightly to the right.</li>
      <li>Put the pen down. Repeat the move and clockwise turn <b>5</b> times. Lift the pen and run your script.</li>
    </ol>${preview()}<p class="note"><b>Why 144°?</b> The sprite turns through two full rotations as it draws this star. 720° ÷ 5 = 144°.</p>`,
    visual:blocks('star','Use point in direction once before the loop. Use turn inside the loop.'),
    check:'Your star has five points and touches the top of the tree.',
    hint:'A pentagon means the angle may be 72°. Use 144° to cross the lines. If the star floats away, check the first direction is 162 and the move distance is 42.'
  },
  {
    name:'Baubles', title:'Hang some baubles', time:'4 min',
    guide:`<ol>
      <li>Increase the pen size to <b>16</b>. Choose red and draw a tiny line just <b>1 step</b> long. The thick pen makes it look like a dot.</li>
      <li>Right-click the last <b>set pen color to</b> block and duplicate from there. Snap it underneath. Change the colour and coordinates.</li>
      <li>Add at least three baubles in total. Pick points on the tree below and type their x and y values into Scratch.</li>
    </ol>${preview(true)}
    <p class="note">Click the tree or focus it and use the arrow keys. Hold Shift to move 10 steps. The ring shows the position for your next bauble.</p>`,
    visual:blocks('bauble','Try x = 32, y = 46 for a matching dot on the right. Try x = 0, y = −30 for a central one.'),
    check:'Run your project twice. The same tree and baubles should appear each time, with no stray lines.',
    hint:'If two dots are connected, put pen up immediately after move 1. If your tree is now too thick, check the pen size resets to 6 at the top of your script.'
  },
  {
    name:'Finish', title:'Make it your own', time:'5–10 min',
    guide:`<p>Choose a challenge if you have time. Open a heading for a hint, then save your project and try the exit ticket.</p>
     <details><summary>Bronze · Hang six different colours</summary><p>Use a different colour for each dot. For matching pairs, try x = −32 and 32 at y = 46, x = −52 and 52 at y = −30, then x = −72 and 72 at y = −106.</p></details>
     <details><summary>Silver · Wrap a present</summary><p>Lift the pen. Set its size to 5, choose red, go to x = 100, y = −105 and face right. Pen down. Repeat 4 times, moving 40 and turning clockwise 90°. Lift the pen. Add a ribbon in a second colour.</p></details>
     <details><summary>Gold · Scatter snow across the stage</summary><div>Use two green <b>pick random</b> blocks from Operators inside one blue go to block. Put the entire dot sequence in a loop. Run twice to see a new pattern.<br><br>${diagram('snow')}</div></details>
     <details><summary>Platinum · Build the layers with a loop</summary><p>Save a copy first. Replace the three triangle stacks with one outer <b>repeat 3</b>. Start variables <b>side</b> at 80 and <b>base</b> at 46. In each pass, go to x = side ÷ −2, y = base, face right and draw one triangle using the inner loop. Use <b>side</b> in move. Lift the pen, increase side by 40 and change base by −76.</p></details>
     <p style="margin-top:18px"><b>Save your work.</b> In Scratch, open <b>File</b> and choose the option to save to your computer. Name the file <b>Christmas Tree.sb3</b> and check where it downloaded.</p>`,
    visual:`<h3>One possible design</h3>${preview()}<div class="exit"><h3>Success checklist</h3>
      ${['My tree has three centred triangles.','My trunk and star are in the right places.','I added at least three baubles.','I tested the green flag twice and saved my project.'].map(item=>'<label><input type="checkbox"> '+item+'</label>').join('')}
    </div><div class="exit"><h3>Exit ticket</h3>
      ${quiz('Which block stops a line appearing as you move to a new bauble?', ['hide','pen up','erase all'],1,['Hiding a sprite still lets it draw. Which block lifts the tip?','Correct. Move with the pen up, then put it down to draw.','That would remove your whole tree. Try again.'])}
      <p style="margin-top:16px"><b>Tell a partner</b> how a repeat loop saved you work. What would happen if you changed the triangle’s turn to 90° but still repeated it three times?</p>
    </div>`,
    check:'Show your finished project to a partner. Point to the loop that draws the star and explain what the two numbers inside it do.',
    hint:'If you see an open shape, trace one pass of the loop with your finger. Three turns of 90° only make 270°. A fourth move and turn would complete a square.'
  }
];

// Scratch headings start at north and increase clockwise. SVG y increases downwards.
function path(x, y, heading, distances, turn, colour, size = 6) {
  let d = 'M' + x + ' ' + -y;
  for (const distance of distances) {
    const angle = heading * Math.PI / 180;
    x += distance * Math.sin(angle);
    y += distance * Math.cos(angle);
    d += 'L' + x.toFixed(3) + ' ' + (-y).toFixed(3);
    heading += turn;
  }
  return '<path d="' + d + '" fill="none" stroke="' + colour + '" stroke-width="' + size + '" stroke-linejoin="round" stroke-linecap="round" pathLength="1"/>';
}
function draw(step) {
  const svg = byId('drawing');
  if (!svg) return;
  const shapes = [];
  for (let i = 0; i < (step === 1 ? 1 : 3); i++) {
    const side = 80 + 40 * i;
    shapes.push(path(-side/2, 46-76*i, 90, [side,side,side], -120, '#138453'));
  }
  if (step >= 3) shapes.push(path(-18,-106,90,[36,42,36,42],90,'#945126'));
  if (step >= 4) shapes.push(path(0,142,162,[42,42,42,42,42],144,'#ffb50a'));
  if (step >= 5) shapes.push(path(-32,46,162,[1],0,'#eb314b',16));
  if (step === 6) {
    for (const [x,y,c] of [[32,46,'#ffad00'],[-52,-30,'#a452dd'],[52,-30,'#e33875'],[-72,-106,'#098de6'],[72,-106,'#ef601d']])
      shapes.push(path(x,y,162,[1],0,c,16));
  }
  svg.innerHTML = shapes.join('');
  if (step === 5) {
    let x = 32, y = 46;
    const ring = document.createElementNS(svg.namespaceURI,'circle');
    ring.setAttribute('r','11');
    ring.setAttribute('fill','#ffc74480');
    ring.setAttribute('stroke','#172e49');
    ring.setAttribute('stroke-width','3');
    svg.append(ring);
    function move(nx,ny) {
      x = Math.max(-240,Math.min(240,Math.round(nx)));
      y = Math.max(-180,Math.min(180,Math.round(ny)));
      ring.setAttribute('cx',x);
      ring.setAttribute('cy',-y);
      byId('coords').textContent = 'x = ' + x + '   y = ' + y;
    }
    move(x,y);
    svg.onclick = e => {
      const point = new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());
      move(point.x,-point.y);
    };
    svg.onkeydown = e => {
      const delta = {ArrowLeft:[-1,0], ArrowRight:[1,0], ArrowUp:[0,1], ArrowDown:[0,-1]}[e.key];
      if (!delta) return;
      e.preventDefault();
      const scale = e.shiftKey ? 10 : 1;
      move(x+scale*delta[0],y+scale*delta[1]);
    };
  } else {
    const replay = byId('replay');
    replay.onclick = () => {
      const paths = [...svg.querySelectorAll('path')];
      paths.forEach((item,i) => {
        item.getAnimations().forEach(anim => anim.cancel());
        item.animate([{strokeDasharray:'1',strokeDashoffset:1},{strokeDasharray:'1',strokeDashoffset:0}],
          {duration:i<5?1050:170,delay:i<5?i*1080:5400+(i-5)*190,fill:'backwards'});
      });
    };
  }
}

// Store lesson ticks in this tab only. Project files stay in Scratch.
const key = 'kngs-scratch-xmas-v1';
let completed = new Set();
try {
  const saved = JSON.parse(sessionStorage.getItem(key));
  if (Array.isArray(saved)) completed = new Set(saved.filter(i => Number.isInteger(i) && steps[i]));
} catch {}
let current;
const tabs = steps.map(({name}, i) => {
  const button = document.createElement('button');
  button.innerHTML = '<span class="dot" aria-hidden="true"></span>' + name;
  button.onclick = () => navigate(i);
  byId('steps').append(button);
  return button;
});
function updateProgress() {
  tabs.forEach((button, i) => {
    const done = completed.has(i);
    button.toggleAttribute('data-done',done);
    button.firstElementChild.textContent = done ? '✓' : i+1;
    button.setAttribute('aria-label', 'Step ' + (i+1) + ', ' + steps[i].name + (done ? ', complete' : ''));
    if (i === current) button.setAttribute('aria-current','step');
    else button.removeAttribute('aria-current');
  });
  byId('progress').textContent = completed.size === steps.length ? 'All steps complete!' : completed.size + ' of ' + steps.length + ' complete';
  byId('prev').disabled = current === 0;
  const more = steps.some((_,i) => i !== current && !completed.has(i));
  byId('next').textContent = current === steps.length-1
    ? (completed.size === steps.length ? 'Start again' : more ? 'Review missed steps →' : 'Finish task ✓')
    : 'Done & next →';
  try { sessionStorage.setItem(key, JSON.stringify([...completed])); } catch {}
}
function navigate(i) {
  if (i === current) return;
  location.hash = 'step-' + (i+1);
}
function render(focus) {
  const match = /^#step-([1-7])$/.exec(location.hash);
  current = match ? Number(match[1])-1 : 0;
  const step = steps[current];
  byId('timing').textContent = 'Step ' + (current+1) + ' of ' + steps.length + '  ·  ' + step.time;
  byId('heading').textContent = step.title;
  byId('guide').innerHTML = step.guide;
  byId('visual').innerHTML = step.visual;
  byId('check').textContent = step.check;
  byId('hint').textContent = step.hint;
  byId('help').open = false;
  if (focus && current === 0) window.scrollTo(0,0);
  draw(current);
  updateProgress();
  if (focus && current !== 0) {
    byId('heading').focus({preventScroll:true});
    if (byId('work').getBoundingClientRect().top < 0 || innerHeight < 920 || innerWidth < 721)
      byId('work').scrollIntoView({block:'start'});
  }
}
byId('prev').onclick = () => navigate(current-1);
byId('next').onclick = () => {
  if (current === steps.length-1 && completed.size === steps.length) {
    completed.clear();
    updateProgress();
    navigate(0);
    window.scrollTo(0,0);
    return;
  }
  if (current === steps.length-1 && steps.some((_,i) => i !== current && !completed.has(i))) {
    navigate(steps.findIndex((_,i) => !completed.has(i)));
    return;
  }
  completed.add(current);
  updateProgress();
  if (current < steps.length-1) navigate(current+1);

};
const dialog = document.querySelector('dialog');
byId('close').onclick = () => dialog.close();
dialog.onclick = e => { if (e.target === dialog) dialog.close(); };
byId('work').addEventListener('click', e => {
  const button = e.target.closest('button');
  if (!button) return;
  if (button.dataset.zoom) {
    const [title, explanation] = diagrams[button.dataset.zoom];
    byId('caption').textContent = title;
    const text = document.createElement('p');
    text.textContent = explanation;
    byId('big').replaceChildren(button.querySelector('img').cloneNode(), text);
    dialog.showModal();
  }
  if (button.hasAttribute('data-answer')) {
    button.closest('.quiz').querySelector('output').textContent = button.dataset.response;
  }
});
window.addEventListener('hashchange', () => render(true));
render(false);
