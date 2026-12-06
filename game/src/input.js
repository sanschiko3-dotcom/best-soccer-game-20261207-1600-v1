// input: game logic and presentation.
export const keys = new Set();
export const taps = new Set();
addEventListener('keydown', e => { if (!keys.has(e.code))
    taps.add(e.code);
keys.add(e.code);
if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code))
    e.preventDefault();
});
addEventListener('keyup', e => keys.delete(e.code));
