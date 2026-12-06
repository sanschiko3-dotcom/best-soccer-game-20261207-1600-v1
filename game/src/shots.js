// shots: game logic and presentation.

// Public behavior for this module.
export function stage(s, shot) { if (!shot)
    return;
s.auto = true;
s.state = shot === 'start' ? 'squad' : 'match';
if (shot !== 'start') {
    s.minute = shot === 'end' ? 90 : 64;
    s.score = [2, 1];
    s.shots = 7;
    s.target = 5;
    s.possession = 70;
    s.log = ['Dara: Rain sweeps across the derby.', 'Bram: Their keeper is off his line.', 'Dara: A brace! The Golden Boot is within reach.'];
    s.players[0].x = 730;
    s.ball.x = 750;
    s.parts.ANKLE = 74;
} if (shot === 'storm')
    s.rain = true;
if (shot === 'end') {
    s.state = 'results';
    // The staged full-time board must agree with the career ledger it shows.
    s.career.goals = s.score[0];
    s.career.credits += 800;
    s.career.medals = [s.career.medals[0] || 'Debut 1'];
}
}
