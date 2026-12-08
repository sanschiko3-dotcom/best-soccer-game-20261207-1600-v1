export function stage(model, label) {
  if (!label) return;
  Object.assign(model, { auto: true, state: label === 'start' ? 'squad' : 'match' });
  if (label === 'start') return;
  Object.assign(model, {
    minute: label === 'end' ? 90 : 64,
    score: [2, 1], shots: 7, target: 5, possession: 70,
    log: [
      'Dara: Rain sweeps across the derby.',
      'Bram: Their keeper is off his line.',
      'Dara: A brace! The Golden Boot is within reach.'
    ]
  });
  Object.assign(model.players[0], { x: 730 });
  Object.assign(model.ball, { x: 750 });
  Object.assign(model.parts, { ANKLE: 74 });
  if (label === 'storm') model.rain = true;
  if (label !== 'end') return;
  model.state = 'results';
  model.career.goals = model.score[0];
  model.career.credits = model.career.credits + 800;
  model.career.medals = [model.career.medals[0] || 'Debut 1'];
}
