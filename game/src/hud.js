const gold = '#ffcf74';
export function text(brush, message, left, top, pixels = 13, ink = '#c4d5df') {
  Object.assign(brush, { fillStyle: ink, font: `${pixels}px monospace` });
  brush.fillText(message, left, top);
}
function contracts(brush, model) {
  text(brush, 'MATCH CONTRACT / +120 each', 940, 100, 14, gold);
  const tally = model.score;
  const checklist = [
    ['Win the match', tally[0] > tally[1]],
    ['Score 2+', tally[0] >= 2],
    ['60% possession', model.possession > 50],
    ['5 shots on target', model.target >= 5],
    ['Concede at most 1', tally[1] <= 1],
    ['BONUS Hat-trick', tally[0] >= 3],
    ['BONUS Clean sheet', tally[1] === 0]
  ];
  checklist.forEach(([label, complete], row) => {
    text(brush, `${complete ? '[x]' : '[ ]'} ${label}`, 940, 126 + row * 23, 13, complete ? '#7ee9b1' : '#aab7c4');
  });
}
function condition(brush, model) {
  text(brush, 'CONDITION / REAL EFFECTS', 18, 100, 12, gold);
  Object.entries(model.parts).forEach(([label, value], row) => {
    const baseline = 140 + row * 48;
    text(brush, label, 18, baseline - 10);
    brush.fillStyle = '#263445';
    brush.fillRect(18, baseline, 135, 6);
    brush.fillStyle = value > 60 ? '#71ddb0' : '#edaa65';
    brush.fillRect(18, baseline, value * 1.35, 6);
  });
  text(brush, `STAMINA ${model.stamina.toFixed(0)}%`, 18, 390);
}
export function hud(brush, model) {
  const ledger = model.career;
  text(brush, 'STRIKER’S LEDGER', 22, 30, 23, gold);
  text(brush, `${model.league} | MATCH ${ledger.match + 1}/18`, 22, 54);
  text(brush, `NORTHBANK ${model.score[0]} : ${model.score[1]} ROVERS`, 450, 34, 22, '#ffffff');
  text(brush, `${Math.floor(model.minute)}' +3   ${model.rain ? 'RAIN DERBY' : 'CLEAR SKIES'}`, 470, 58);
  const remaining = 180 - model.minute;
  const clock = `${Math.floor(remaining / 60)}:${String(Math.floor(remaining % 60)).padStart(2, '0')}`;
  text(brush, `WINDOW CLOSES IN ${clock}`, 930, 30, 16, gold);
  text(brush, `${ledger.credits} CR | BOOT ${ledger.goals} / RIVAL 12`, 930, 55);
  contracts(brush, model);
  condition(brush, model);
  const ownership = Math.min(88, 50 + model.possession / 6).toFixed(0);
  text(brush, `SHOTS ${model.shots} | TARGET ${model.target} | POSSESSION ${ownership}% | STREAK x${model.score[0] + 1}`, 190, 407, 14, gold);
  model.log.slice(0, 3).forEach((entry, row) => text(brush, entry, 190, 426 + row * 16, 12));
  text(brush, 'WASD MOVE  SPACE SHOOT  X PASS  SHIFT SPRINT  P PAUSE  R RESTART  M MUTE', 18, 478, 12);
}
