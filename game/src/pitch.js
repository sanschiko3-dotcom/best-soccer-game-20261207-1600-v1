// pitch: game logic and presentation.

// Public behavior for this module.
export function team() { return Array.from({ length: 11 }, (_, i) => ({ x: i < 5 ? 220 + (i % 3) * 90 : 590 + (i % 3) * 60, y: 135 + (i % 4) * 65, side: i < 5 ? 0 : 1 }));
}

// Public behavior for this module.
export function kick(s, pass = false) { const p = s.players[0], b = s.ball;
if (Math.hypot(p.x - b.x, p.y - b.y) > 40)
    return;
s.shots += !pass;
s.target += !pass;
b.vx = pass ? 190 : s.striker.power * (.6 + s.parts.HEAD / 250);
b.vy = pass ? (240 - b.y) * 2 : (240 - b.y) * 2 + (s.rng() - .5) * (100 - s.parts.MORALE);
s.log.unshift(pass ? 'Bram: Keep the ball moving.' : 'Dara: A strike towards the far corner!');
}

// Public behavior for this module.
export function physics(s, dt, dx, dy, sprint) {
    const p = s.players[0], b = s.ball;
    const speed = s.striker.speed * (.5 + s.parts.ANKLE / 200) * (sprint && s.stamina > 0 ? 1.5 : 1);
    p.x = Math.max(180, Math.min(900, p.x + dx * speed * dt * s.parts.HAMSTRING / 100));
    p.y = Math.max(100, Math.min(380, p.y + dy * speed * dt));
    s.stamina = Math.max(0, Math.min(100, s.stamina + dt * (sprint ? -12 * (2 - s.parts.LUNGS / 100) : 7)));
    for (let i = 1;
i < s.players.length;
i++) {
        const a = s.players[i], attack = a.side === 1;
        const tx = attack ? b.x : p.x - 70 + (i % 2) * 120, ty = attack ? b.y : 110 + i * 60;
        a.x += (tx - a.x) * dt * (attack ? .38 : .7);
        a.y += (ty - a.y) * dt * .6;
        if (attack && Math.hypot(a.x - b.x, a.y - b.y) < 17) {
            b.vx = -190;
            b.vy = (240 - b.y) * 1.6;
            if (s.rng() < .015) {
                s.parts.ANKLE = Math.max(20, s.parts.ANKLE - 8);
                s.log.unshift('Dara: Late tackle! Free kick awarded.');
            }
        }
    }
    if (Math.hypot(p.x - b.x, p.y - b.y) < 25 && Math.abs(b.vx) < 100) {
        b.x = p.x + 16;
        b.y = p.y;
        s.possession += dt;
    }
    b.x += b.vx * dt;
    b.y += b.vy * dt;
    b.vx *= Math.pow(.7, dt);
    b.vy *= Math.pow(.7, dt);
    if (b.y < 102 || b.y > 378) {
        b.vy *= -1;
        b.y = Math.max(102, Math.min(378, b.y));
    }
    if (b.x > 905 || b.x < 178) {
        if (b.y > 200 && b.y < 280) {
            const own = b.x < 178;
            s.score[own ? 1 : 0]++;
            s.banner = own ? 'CONCEDED' : 'GOAL! +500';
            if (!own) {
                s.career.goals++;
                s.career.credits += 500;
            }
            s.log.unshift('Dara: ' + s.banner);
        }
        b.x = 540;
        b.y = 240;
        b.vx = 0;
        b.vy = 0;
        p.x = 490;
    }
}
