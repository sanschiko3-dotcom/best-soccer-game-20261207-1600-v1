// audio: game logic and presentation.
let context;
export let muted = false;

// Public behavior for this module.
export function mute() { muted = !muted;
}

// Public behavior for this module.
export function beep() { if (muted)
    return;
try {
    context ??= new AudioContext();
    const o = context.createOscillator(), g = context.createGain();
    o.connect(g);
    g.connect(context.destination);
    o.frequency.value = 660;
    g.gain.value = .04;
    o.start();
    o.stop(context.currentTime + .12);
}
catch { } }
