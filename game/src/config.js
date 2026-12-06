// config: game logic and presentation.
export const leagues = ['Sunday League', 'City Cup', 'National League', 'Continental Nights', 'World Qualifiers', 'Golden Boot Final'];
export const strikers = [{ name: 'POACHER', speed: 150, power: 390, cost: 0 }, { name: 'PLAYMAKER', speed: 165, power: 340, cost: 400 }, { name: 'TARGET MAN', speed: 120, power: 450, cost: 600 }];
export const upgrades = ['Boots', 'First touch', 'Finishing', 'Vision', 'Passing', 'Strength', 'Heading', 'Recovery', 'Lungs', 'Balance', 'Composure', 'Captaincy'];
export const medals = Array.from({ length: 24 }, (_, i) => ['Debut', 'Brace', 'Hat trick', 'Clean sheet', 'Possession', 'Marksman'][i % 6] + ' ' + (1 + Math.floor(i / 6)));
