import { hud, text } from './hud.js';
const accent = '#ffcf74';
function disc(brush, x, y, radius, ink) {
  brush.fillStyle = ink;
  brush.beginPath();
  brush.arc(x, y, radius, 0, 7);
  brush.fill();
}
function field(brush) {
  brush.fillStyle = '#101c2a';
  brush.fillRect(0, 0, 1280, 480);
  Array.from({ length: 10 }, (_, stripe) => {
    brush.fillStyle = stripe % 2 ? '#245b4e' : '#286454';
    brush.fillRect(178 + stripe * 73, 86, 73, 304);
  });
  brush.strokeStyle = '#a1c9b3';
  brush.lineWidth = 2;
  brush.strokeRect(185, 98, 715, 282);
  brush.beginPath();
  brush.moveTo(540, 98);
  brush.lineTo(540, 380);
  brush.stroke();
  brush.beginPath();
  brush.arc(540, 240, 47, 0, 7);
  brush.stroke();
  [[185, 163, 98, 154], [802, 163, 98, 154], [166, 200, 20, 80], [900, 200, 20, 80]].forEach(box => brush.strokeRect(...box));
}
function athletes(brush, model) {
  model.players.forEach((runner, number) => {
    brush.fillStyle = '#081c24';
    brush.beginPath();
    brush.ellipse(runner.x + 3, runner.y + 9, 12, 5, 0, 0, 7);
    brush.fill();
    disc(brush, runner.x, runner.y, 10, number === 0 ? accent : runner.side ? '#e8787b' : '#7ac8e9');
    text(brush, String(number + 1), runner.x - 4, runner.y + 4, 11, '#101c2a');
    if (number !== 0) return;
    brush.strokeStyle = accent;
    brush.strokeRect(runner.x - 15, runner.y - 15, 30, 30);
  });
  disc(brush, model.ball.x, model.ball.y, 5, 'white');
}
function weather(brush, minute) {
  brush.strokeStyle = '#a8d4df66';
  for (let drop = 0; drop < 100; drop += 1) {
    const left = 180 + (drop * 97 + minute * 20) % 730;
    const top = 90 + drop * 53 % 290;
    brush.beginPath();
    brush.moveTo(left, top);
    brush.lineTo(left - 5, top + 12);
    brush.stroke();
  }
}
function map(brush, model) {
  text(brush, 'TACTICAL MAP', 950, 325, 12, accent);
  brush.strokeRect(950, 335, 270, 65);
  for (const runner of model.players) {
    brush.fillStyle = runner.side ? '#e8787b' : accent;
    brush.fillRect(950 + (runner.x - 180) / 3, 335 + (runner.y - 90) / 5, 4, 4);
  }
}
function board(brush, model) {
  const finished = model.state === 'results', deciding = model.state === 'decision';
  const heading = finished ? 'FULL TIME / SEASON LEDGER' : deciding ? 'COACH BRAM / YOUR CALL' : 'NORTHBANK / SQUAD ROOM';
  let entries;
  if (finished) entries = [
    `${model.score.join(' : ')}   +800 CR / MEDALS ${model.career.medals.length}/24`,
    `GOLDEN BOOT ${model.career.goals} GOALS / RIVAL 12`, 'ENTER NEXT MATCH'
  ];
  else if (deciding) entries = [model.decision, `1: ${model.options[0]}`, `2: ${model.options[1]}`];
  else entries = [
    `${model.striker.name} / READY FOR KICKOFF`,
    '1 POACHER 0CR / 2 PLAYMAKER 400CR / 3 TARGET 600CR',
    `U UPGRADE 150CR (${model.career.upgrades.length}/12) / H PHYSIO 100CR`,
    'ENTER PLAY / 6 LEAGUES / 18 MATCHES'
  ];
  brush.fillStyle = '#0a1429ee';
  brush.fillRect(290, 125, 630, 265);
  text(brush, heading, 325, 160, 21, accent);
  entries.forEach((entry, row) => text(brush, entry, 325, 200 + row * 32, 14));
}
export function render(brush, model) {
  field(brush);
  athletes(brush, model);
  if (model.rain) weather(brush, model.minute);
  hud(brush, model);
  map(brush, model);
  if (model.state !== 'match') board(brush, model);
  else if (model.banner) text(brush, model.banner, 410, 120, 24, accent);
}
