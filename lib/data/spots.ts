/**
 * Where the places named in the anti-strats and debriefs are, in % of the minimap.
 * Names are the ones the team uses (Ucka, Pizza…), so a picture and its text say the same thing.
 */
export const SPOTS: Record<string, Record<string, readonly [number, number]>> = {
  bind: {
    'A site': [73, 32], 'B site': [29, 29], 'Bath': [84, 43], 'Short A': [62.5, 48.5], 'Lamp': [59, 34.5], 'Heaven': [74, 20.5], 'A lobby': [77, 60],
    'B long': [19, 51], 'Ucka': [32, 44], 'B back': [28.5, 20.3], 'Short B': [40, 51], 'Fountain': [25, 61],
  },
  abyss: {
    'A site': [44, 14], 'B site': [41, 84], 'A main': [63.4, 19], 'B main': [62, 85.5], 'A lobby': [77.5, 24], 'B lobby': [82, 79],
    'Top mid': [31, 43], 'Mid': [47, 52], 'Bottom mid': [60, 52], 'B link': [31, 66],
  },
  ascent: {
    'A site': [33, 14], 'B site': [28.5, 74], 'A main': [48.4, 20], 'B main': [40.5, 71], 'A lobby': [60, 26.5], 'B lobby': [58, 73], 'Wine': [48.6, 7],
    'Heaven': [23, 17], 'Tree': [39.5, 29], 'Short': [46, 35], 'Top mid': [66, 39], 'Mid': [53, 48], 'Bottom mid': [40, 50], 'Market': [29.8, 50.5],
    'Pizza': [30.6, 44.5], 'Boat': [27, 88], 'B stairs': [30, 63], 'CT': [13, 44], 'Link': [51, 60],
  },
  split: {
    'A site': [33, 17], 'B site': [33, 84], 'A main': [49, 21], 'B main': [54, 86.5], 'A heaven': [32, 33], 'B heaven': [43, 68], 'Mid': [53, 54.5],
    'Mail': [46.5, 61], 'Vent': [42.5, 46], 'CT': [14, 53], 'A CT': [15.5, 25], 'B lobby': [70, 80], 'Bottom mid': [63, 55],
  },
  breeze: {
    'A site': [86, 47], 'B site': [15, 31], 'A main': [84, 60], 'B main': [14, 52], 'B window': [18, 65], 'Elbow': [25, 50], 'Nest': [48, 21.5],
    'Mid': [50, 55], 'Doors': [63, 46.5], 'Bottom mid': [50, 71],
  },
  haven: {
    'A site': [39, 15], 'B site': [40, 50], 'C site': [34, 83], 'A long': [59, 20], 'C long': [58, 85], 'Heaven': [30, 14], 'Garage': [49, 63], 'C window': [41.5, 64],
    'Bottom mid': [57, 50], 'Mid doors': [62, 62.5], 'C lobby': [71, 78], 'A short': [50, 38], 'CT': [13, 42],
  },
  lotus: {
    'A site': [88, 34], 'B site': [50, 44], 'C site': [12, 44], 'A main': [74, 56], 'Tree': [86, 48], 'Waterfall': [31, 44], 'C link': [35, 37.5],
  },
  pearl: {
    'A site': [86, 32], 'B site': [18, 40], 'A main': [92, 54], 'B main': [9, 62], 'Mid': [55, 62], 'Art': [69, 52.5], 'B link': [38, 50],
  },
};

export const spotsOf = (map: string) => SPOTS[map.toLowerCase()] ?? {};
