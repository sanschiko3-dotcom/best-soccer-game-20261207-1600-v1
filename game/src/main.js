import { leagues, strikers, upgrades, medals } from './config.js';
import { random } from './random.js';
import { keys, taps } from './input.js';
import { load, save } from './economy.js';
import { team, physics, kick } from './pitch.js';
import { render } from './render.js';
import { stage } from './shots.js';
import { mute, beep } from './audio.js';
const surface = document.querySelector('canvas');
const brush = surface.getContext('2d');
const query = new URLSearchParams(location.search);
let campaign, previousFrame = 0;
function openCareer() {
  const ledger = load();
  campaign = {
    career: ledger, rng: random(Number(query.get('seed') || 1)),
    state: 'squad', striker: strikers[0],
    league: leagues[Math.min(5, Math.floor(ledger.match / 3))],
    players: team(), ball: { x: 250, y: 240, vx: 0, vy: 0 },
    parts: { ANKLE: 100, HAMSTRING: 100, HEAD: 100, LUNGS: 100, MORALE: 100 },
    score: [0, 0], minute: 0, stamina: 100,
    shots: 0, target: 0, possession: 0,
    log: ['Dara: Welcome to Northbank.', 'Bram: Play the channels. Make every chance count.'],
    banner: '', rain: false, nextDecision: 25
  };
  stage(campaign, query.get('shot'));
}
function squadActions(model) {
  strikers.forEach((candidate, slot) => {
    if (!taps.has(`Digit${slot + 1}`) || model.career.credits < candidate.cost) return;
    model.striker = candidate;
    model.career.credits -= candidate.cost;
    save(model.career);
  });
  if (taps.has('KeyU') && model.career.credits >= 150 && model.career.upgrades.length < 12) {
    model.career.credits -= 150;
    model.career.upgrades.push(upgrades[model.career.upgrades.length]);
    model.striker = { ...model.striker, power: model.striker.power + 20 };
    save(model.career);
  }
  if (taps.has('KeyH') && model.career.credits >= 100) {
    model.career.credits -= 100;
    for (const limb of Object.keys(model.parts)) model.parts[limb] = 100;
    save(model.career);
  }
}
function coachAnswer(model) {
  const aggressive = taps.has('Digit1');
  if (!aggressive && !taps.has('Digit2')) return;
  if (aggressive) {
    model.stamina = Math.max(0, model.stamina - 20);
    model.parts.MORALE = Math.min(100, model.parts.MORALE + 10);
    kick(model);
  } else {
    model.stamina = Math.min(100, model.stamina + 15);
    model.minute += 2;
  }
  model.log.unshift('Bram: Decision made. Commit to the plan.');
  model.nextDecision += 25;
  model.state = 'match';
}
const held = (...codes) => codes.some(code => keys.has(code));
function advanceMatch(model, seconds) {
  model.minute += seconds * 0.55;
  model.rain = model.rain || model.minute > 55;
  let horizontal = Number(held('KeyD', 'ArrowRight')) - Number(held('KeyA', 'ArrowLeft'));
  let vertical = Number(held('KeyS', 'ArrowDown')) - Number(held('KeyW', 'ArrowUp'));
  if (model.auto) {
    horizontal = model.ball.x > model.players[0].x ? 1 : -1;
    vertical = Math.sign(model.ball.y - model.players[0].y);
    if (model.rng() < 0.025) kick(model);
  }
  physics(model, seconds, horizontal, vertical, held('ShiftLeft'));
  if (taps.has('Space')) { kick(model); beep(); }
  if (taps.has('KeyX')) kick(model, true);
  if (model.minute > model.nextDecision && !model.auto) {
    const prompts = ['SHOOT vs PASS', 'PRESS HIGH vs SIT BACK', 'SUB STRIKER vs KEEP HIM ON'];
    model.decision = prompts[Math.floor(model.nextDecision / 25) - 1];
    model.options = ['Shoot/press: -20 stamina, +10 morale', 'Conserve: +2 minutes, +15 stamina'];
    model.state = 'decision';
  }
  if (model.minute < 93) return;
  model.state = 'results';
  model.career.match = Math.min(17, model.career.match + 1);
  model.career.credits += 800;
  model.career.medals.push(medals[model.career.match % 24]);
  save(model.career);
}
function animate(timestamp) {
  const seconds = Math.min(0.04, (timestamp - previousFrame) / 1000 || 0.016);
  previousFrame = timestamp;
  if (taps.has('KeyR')) openCareer();
  if (taps.has('KeyM')) mute();
  if (taps.has('KeyP')) campaign.state = campaign.state === 'match' ? 'pause' : 'match';
  if (campaign.state === 'squad') squadActions(campaign);
  if (taps.has('Enter') && ['squad', 'results'].includes(campaign.state)) {
    if (campaign.state === 'results') openCareer();
    campaign.state = 'match';
  }
  if (campaign.state === 'decision') coachAnswer(campaign);
  if (campaign.state === 'match') advanceMatch(campaign, seconds);
  render(brush, campaign);
  taps.clear();
  requestAnimationFrame(animate);
}
openCareer();
requestAnimationFrame(animate);
