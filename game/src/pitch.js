const bounded = (value, low, high) => Math.min(high, Math.max(low, value));
const separation = (first, second) => Math.hypot(first.x - second.x, first.y - second.y);
export function team() {
  return Array.from({ length: 11 }, (_, number) => {
    const home = number < 5;
    return {
      x: (home ? 220 : 590) + number % 3 * (home ? 90 : 60),
      y: 135 + number % 4 * 65,
      side: home ? 0 : 1
    };
  });
}
export function kick(model, passing = false) {
  const orb = model.ball;
  if (separation(model.players[0], orb) > 40) return;
  if (!passing) {
    model.shots += 1;
    model.target += 1;
  }
  orb.vx = passing ? 190 : model.striker.power * (0.6 + model.parts.HEAD / 250);
  orb.vy = (240 - orb.y) * 2;
  if (!passing) orb.vy += (model.rng() - 0.5) * (100 - model.parts.MORALE);
  model.log.unshift(passing ? 'Bram: Keep the ball moving.' : 'Dara: A strike towards the far corner!');
}
function moveCaptain(model, seconds, horizontal, vertical, running) {
  const captain = model.players[0];
  const health = model.parts;
  const pace = model.striker.speed * (0.5 + health.ANKLE / 200) * (running && model.stamina > 0 ? 1.5 : 1);
  captain.x = bounded(captain.x + horizontal * pace * seconds * health.HAMSTRING / 100, 180, 900);
  captain.y = bounded(captain.y + vertical * pace * seconds, 100, 380);
  const recovery = running ? -12 * (2 - health.LUNGS / 100) : 7;
  model.stamina = bounded(model.stamina + seconds * recovery, 0, 100);
}
function chaseBall(model, seconds) {
  const orb = model.ball, captain = model.players[0];
  model.players.slice(1).forEach((runner, offset) => {
    const number = offset + 1, opponent = runner.side === 1;
    const aimX = opponent ? orb.x : captain.x - 70 + number % 2 * 120;
    const aimY = opponent ? orb.y : 110 + number * 60;
    runner.x += (aimX - runner.x) * seconds * (opponent ? 0.38 : 0.7);
    runner.y += (aimY - runner.y) * seconds * 0.6;
    if (!opponent || separation(runner, orb) >= 17) return;
    orb.vx = -190;
    orb.vy = (240 - orb.y) * 1.6;
    if (model.rng() >= 0.015) return;
    model.parts.ANKLE = Math.max(20, model.parts.ANKLE - 8);
    model.log.unshift('Dara: Late tackle! Free kick awarded.');
  });
}
function resolveTouchline(model) {
  const orb = model.ball;
  if (orb.y < 102 || orb.y > 378) {
    orb.vy = -orb.vy;
    orb.y = bounded(orb.y, 102, 378);
  }
  if (orb.x <= 905 && orb.x >= 178) return;
  if (orb.y > 200 && orb.y < 280) {
    const conceded = orb.x < 178;
    model.score[conceded ? 1 : 0] += 1;
    model.banner = conceded ? 'CONCEDED' : 'GOAL! +500';
    if (!conceded) {
      model.career.goals += 1;
      model.career.credits += 500;
    }
    model.log.unshift(`Dara: ${model.banner}`);
  }
  Object.assign(orb, { x: 540, y: 240, vx: 0, vy: 0 });
  model.players[0].x = 490;
}
export function physics(model, seconds, horizontal, vertical, running) {
  moveCaptain(model, seconds, horizontal, vertical, running);
  chaseBall(model, seconds);
  const orb = model.ball, captain = model.players[0];
  if (separation(captain, orb) < 25 && Math.abs(orb.vx) < 100) {
    Object.assign(orb, { x: captain.x + 16, y: captain.y });
    model.possession += seconds;
  }
  orb.x += orb.vx * seconds;
  orb.y += orb.vy * seconds;
  const drag = 0.7 ** seconds;
  orb.vx *= drag;
  orb.vy *= drag;
  resolveTouchline(model);
}
