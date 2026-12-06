// hud: game logic and presentation.

// Public behavior for this module.
export function text(c, t, x, y, size = 13, color = '#c4d5df') {
 c.fillStyle = color;
c.font = `${size}px monospace`;
c.fillText(t, x, y);
}

// Public behavior for this module.
export function hud(c, s) {
    text(c, 'STRIKER’S LEDGER', 22, 30, 23, '#ffcf74');
    text(c, `${s.league} | MATCH ${s.career.match + 1}/18`, 22, 54);
    text(c, `NORTHBANK ${s.score[0]} : ${s.score[1]} ROVERS`, 450, 34, 22, '#ffffff');
    text(c, `${Math.floor(s.minute)}' +3   ${s.rain ? 'RAIN DERBY' : 'CLEAR SKIES'}`, 470, 58);
    text(c, `WINDOW CLOSES IN ${Math.floor((180 - s.minute) / 60)}:${String(Math.floor((180 - s.minute) % 60)).padStart(2, '0')}`, 930, 30, 16, '#ffcf74');
    text(c, `${s.career.credits} CR | BOOT ${s.career.goals} / RIVAL 12`, 930, 55);
    text(c, 'MATCH CONTRACT / +120 each', 940, 100, 14, '#ffcf74');
    const goals = [['Win the match', s.score[0] > s.score[1]], ['Score 2+', s.score[0] >= 2], ['60% possession', s.possession > 50], ['5 shots on target', s.target >= 5], ['Concede at most 1', s.score[1] <= 1], ['BONUS Hat-trick', s.score[0] >= 3], ['BONUS Clean sheet', s.score[1] === 0]];
    goals.forEach(([t, v], i) => text(c, (v ? '[x] ' : '[ ] ') + t, 940, 126 + i * 23, 13, v ? '#7ee9b1' : '#aab7c4'));
    text(c, 'CONDITION / REAL EFFECTS', 18, 100, 12, '#ffcf74');
    Object.entries(s.parts).forEach(([k, v], i) => { text(c, k, 18, 130 + i * 48);
c.fillStyle = '#263445';
c.fillRect(18, 140 + i * 48, 135, 6);
c.fillStyle = v > 60 ? '#71ddb0' : '#edaa65';
c.fillRect(18, 140 + i * 48, v * 1.35, 6);
});
    text(c, `STAMINA ${s.stamina.toFixed(0)}%`, 18, 390);
    text(c, `SHOTS ${s.shots} | TARGET ${s.target} | POSSESSION ${Math.min(88, 50 + s.possession / 6).toFixed(0)}% | STREAK x${s.score[0] + 1}`, 190, 407, 14, '#ffcf74');
    s.log.slice(0, 3).forEach((t, i) => text(c, t, 190, 426 + i * 16, 12));
    text(c, 'WASD MOVE  SPACE SHOOT  X PASS  SHIFT SPRINT  P PAUSE  R RESTART  M MUTE', 18, 478, 12);
}
