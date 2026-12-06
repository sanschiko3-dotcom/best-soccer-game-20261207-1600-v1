// economy: game logic and presentation.

// Public behavior for this module.
export function load() { try {
    return JSON.parse(localStorage.ledger) || { credits: 900, match: 0, goals: 0, medals: [], upgrades: [] };
}
catch {
    return { credits: 900, match: 0, goals: 0, medals: [], upgrades: [] };
} }

// Public behavior for this module.
export function save(s) { localStorage.ledger = JSON.stringify(s);
}
