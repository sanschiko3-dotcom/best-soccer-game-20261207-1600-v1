// render: game logic and presentation.
import { hud, text } from './hud.js';

// Public behavior for this module.
export function render(c, s) {
    c.fillStyle = '#101c2a';
    c.fillRect(0, 0, 1280, 480);
    for (let i = 0;
i < 10;
i++) {
        c.fillStyle = i % 2 ? '#245b4e' : '#286454';
        c.fillRect(178 + i * 73, 86, 73, 304);
    }
    c.strokeStyle = '#a1c9b3';
    c.lineWidth = 2;
    c.strokeRect(185, 98, 715, 282);
    c.beginPath();
    c.moveTo(540, 98);
    c.lineTo(540, 380);
    c.stroke();
    c.beginPath();
    c.arc(540, 240, 47, 0, 7);
    c.stroke();
    c.strokeRect(185, 163, 98, 154);
    c.strokeRect(802, 163, 98, 154);
    c.strokeRect(166, 200, 20, 80);
    c.strokeRect(900, 200, 20, 80);
    s.players.forEach((p, i) => {
 c.fillStyle = '#081c24';
c.beginPath();
c.ellipse(p.x + 3, p.y + 9, 12, 5, 0, 0, 7);
c.fill();
c.fillStyle = i === 0 ? '#ffcf74' : p.side ? '#e8787b' : '#7ac8e9';
c.beginPath();
c.arc(p.x, p.y, 10, 0, 7);
c.fill();
text(c, String(i + 1), p.x - 4, p.y + 4, 11, '#101c2a');
if (i === 0) {
        c.strokeStyle = '#ffcf74';
        c.strokeRect(p.x - 15, p.y - 15, 30, 30);
    }
});
    c.fillStyle = 'white';
    c.beginPath();
    c.arc(s.ball.x, s.ball.y, 5, 0, 7);
    c.fill();
    if (s.rain) {
        c.strokeStyle = '#a8d4df66';
        for (let i = 0;
i < 100;
i++) {
            let x = 180 + (i * 97 + s.minute * 20) % 730, y = 90 + (i * 53) % 290;
            c.beginPath();
            c.moveTo(x, y);
            c.lineTo(x - 5, y + 12);
            c.stroke();
        }
    }
    hud(c, s);
    text(c, 'TACTICAL MAP', 950, 325, 12, '#ffcf74');
    c.strokeRect(950, 335, 270, 65);
    s.players.forEach(p => {
 c.fillStyle = p.side ? '#e8787b' : '#ffcf74';
c.fillRect(950 + (p.x - 180) / 3, 335 + (p.y - 90) / 5, 4, 4);
});
    if (s.state !== 'match') {
        c.fillStyle = '#0a1429ee';
        c.fillRect(290, 125, 630, 265);
        text(c, s.state === 'results' ? 'FULL TIME / SEASON LEDGER' : s.state === 'decision' ? 'COACH BRAM / YOUR CALL' : 'NORTHBANK / SQUAD ROOM', 325, 160, 21, '#ffcf74');
        const lines = s.state === 'results' ? [`${s.score.join(' : ')}   +800 CR / MEDALS ${s.career.medals.length}/24`, `GOLDEN BOOT ${s.career.goals} GOALS / RIVAL 12`, 'ENTER NEXT MATCH'] : s.state === 'decision' ? [s.decision, '1: ' + s.options[0], '2: ' + s.options[1]] : [s.striker.name + ' / READY FOR KICKOFF', '1 POACHER 0CR / 2 PLAYMAKER 400CR / 3 TARGET 600CR', `U UPGRADE 150CR (${s.career.upgrades.length}/12) / H PHYSIO 100CR`, 'ENTER PLAY / 6 LEAGUES / 18 MATCHES'];
        lines.forEach((t, i) => text(c, t, 325, 200 + i * 32, 14));
    }
    else if (s.banner)
        text(c, s.banner, 410, 120, 24, '#ffcf74');
}
