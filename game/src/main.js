// main: game logic and presentation.
import { leagues, strikers, upgrades, medals } from './config.js';
import { random } from './random.js';
import { keys, taps } from './input.js';
import { load, save } from './economy.js';
import { team, physics, kick } from './pitch.js';
import { render } from './render.js';
import { stage } from './shots.js';
import { mute, beep } from './audio.js';
const canvas = document.querySelector('canvas'), c = canvas.getContext('2d'), params = new URLSearchParams(location.search);
let s;
function reset() { const career = load();
s = { career, rng: random(Number(params.get('seed') || 1)), state: 'squad', striker: strikers[0], league: leagues[Math.min(5, Math.floor(career.match / 3))], players: team(), ball: { x: 250, y: 240, vx: 0, vy: 0 }, parts: { ANKLE: 100, HAMSTRING: 100, HEAD: 100, LUNGS: 100, MORALE: 100 }, score: [0, 0], minute: 0, stamina: 100, shots: 0, target: 0, possession: 0, log: ['Dara: Welcome to Northbank.', 'Bram: Play the channels. Make every chance count.'], banner: '', rain: false, nextDecision: 25 };
stage(s, params.get('shot'));
}
reset();
let last = 0;
function frame(now) {
    const dt = Math.min(.04, (now - last) / 1000 || .016);
    last = now;
    if (taps.has('KeyR'))
        reset();
    if (taps.has('KeyM'))
        mute();
    if (taps.has('KeyP'))
        s.state = s.state === 'match' ? 'pause' : 'match';
    if (s.state === 'squad') {
        for (let i = 0;
i < 3;
i++)
            if (taps.has('Digit' + (i + 1)) && s.career.credits >= strikers[i].cost) {
                s.striker = strikers[i];
                s.career.credits -= strikers[i].cost;
                save(s.career);
            }
        if (taps.has('KeyU') && s.career.credits >= 150 && s.career.upgrades.length < 12) {
            s.career.credits -= 150;
            s.career.upgrades.push(upgrades[s.career.upgrades.length]);
            s.striker = { ...s.striker, power: s.striker.power + 20 };
            save(s.career);
        }
        if (taps.has('KeyH') && s.career.credits >= 100) {
            s.career.credits -= 100;
            Object.keys(s.parts).forEach(k => s.parts[k] = 100);
            save(s.career);
        }
    }
    if (taps.has('Enter') && ['squad', 'results'].includes(s.state)) {
        if (s.state === 'results')
            reset();
        s.state = 'match';
    }
    if (s.state === 'decision' && (taps.has('Digit1') || taps.has('Digit2'))) {
        if (taps.has('Digit1')) {
            s.stamina = Math.max(0, s.stamina - 20);
            s.parts.MORALE = Math.min(100, s.parts.MORALE + 10);
            kick(s);
        }
        else {
            s.stamina = Math.min(100, s.stamina + 15);
            s.minute += 2;
        }
        s.log.unshift('Bram: Decision made. Commit to the plan.');
        s.nextDecision += 25;
        s.state = 'match';
    }
    if (s.state === 'match') {
        s.minute += dt * .55;
        s.rain ||= s.minute > 55;
        let dx = Number(keys.has('KeyD') || keys.has('ArrowRight')) - Number(keys.has('KeyA') || keys.has('ArrowLeft')), dy = Number(keys.has('KeyS') || keys.has('ArrowDown')) - Number(keys.has('KeyW') || keys.has('ArrowUp'));
        if (s.auto) {
            dx = s.ball.x > s.players[0].x ? 1 : -1;
            dy = Math.sign(s.ball.y - s.players[0].y);
            if (s.rng() < .025)
                kick(s);
        }
        physics(s, dt, dx, dy, keys.has('ShiftLeft'));
        if (taps.has('Space')) {
            kick(s);
            beep();
        }
        if (taps.has('KeyX'))
            kick(s, true);
        if (s.minute > s.nextDecision && !s.auto) {
            const n = Math.floor(s.nextDecision / 25) - 1;
            s.decision = ['SHOOT vs PASS', 'PRESS HIGH vs SIT BACK', 'SUB STRIKER vs KEEP HIM ON'][n];
            s.options = ['Shoot/press: -20 stamina, +10 morale', 'Conserve: +2 minutes, +15 stamina'];
            s.state = 'decision';
        }
        if (s.minute >= 93) {
            s.state = 'results';
            s.career.match = Math.min(17, s.career.match + 1);
            s.career.credits += 800;
            s.career.medals.push(medals[s.career.match % 24]);
            save(s.career);
        }
    }
    render(c, s);
    taps.clear();
    requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
