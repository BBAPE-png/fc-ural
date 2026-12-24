export interface ArenaSector {
  id: string;
  label: string;
  stand: 'A' | 'B' | 'C' | 'D';
  tier: 'нижний ярус' | 'верхний ярус' | 'балкон';
  left: number;
  top: number;
  width: number;
  height: number;
  available: boolean;
  priceRub?: number;
  bgTone: 'light' | 'mid' | 'dark' | 'closed';
  fontSize?: number;
  isActiveDemo?: boolean;
}

/**
 * Exact stadium bowl coordinates extracted from Figma node 190:2056 (362x272 canvas).
 */
export const ARENA_SECTORS: ArenaSector[] = [
  // Stand C (lower tier)
  { id: 'C109', label: '109', stand: 'C', tier: 'нижний ярус', left: 85, top: 51, width: 15, height: 20, available: false, bgTone: 'light' },
  { id: 'C108', label: '108', stand: 'C', tier: 'нижний ярус', left: 100, top: 51, width: 24, height: 20, available: false, bgTone: 'light' },
  { id: 'C107', label: '107', stand: 'C', tier: 'нижний ярус', left: 124, top: 51, width: 25, height: 20, available: false, bgTone: 'light' },
  { id: 'C106', label: '106', stand: 'C', tier: 'нижний ярус', left: 149, top: 51, width: 19, height: 20, available: false, bgTone: 'dark' },
  { id: 'C105', label: '105', stand: 'C', tier: 'нижний ярус', left: 168, top: 51, width: 25, height: 20, available: false, bgTone: 'dark' },
  { id: 'C104', label: '104', stand: 'C', tier: 'нижний ярус', left: 193, top: 51, width: 19, height: 20, available: false, bgTone: 'dark' },
  { id: 'C103', label: '103', stand: 'C', tier: 'нижний ярус', left: 212, top: 51, width: 25, height: 20, available: false, bgTone: 'light' },
  { id: 'C102', label: '102', stand: 'C', tier: 'нижний ярус', left: 237, top: 51, width: 24, height: 20, available: true, priceRub: 850, bgTone: 'light', isActiveDemo: true },
  { id: 'C101', label: '101', stand: 'C', tier: 'нижний ярус', left: 261, top: 51, width: 16, height: 20, available: false, bgTone: 'light' },

  // Stand A (lower tier)
  { id: 'A101', label: '101', stand: 'A', tier: 'нижний ярус', left: 85, top: 199, width: 15, height: 20, available: false, bgTone: 'light' },
  { id: 'A102', label: '102', stand: 'A', tier: 'нижний ярус', left: 100, top: 199, width: 24, height: 20, available: false, bgTone: 'light' },
  { id: 'A103', label: '103', stand: 'A', tier: 'нижний ярус', left: 124, top: 199, width: 25, height: 20, available: false, bgTone: 'light' },
  { id: 'A104', label: '104', stand: 'A', tier: 'нижний ярус', left: 149, top: 199, width: 19, height: 20, available: false, bgTone: 'dark' },
  { id: 'A105', label: '105', stand: 'A', tier: 'нижний ярус', left: 168, top: 199, width: 25, height: 20, available: false, bgTone: 'dark' },
  { id: 'A106', label: '106', stand: 'A', tier: 'нижний ярус', left: 193, top: 199, width: 19, height: 20, available: false, bgTone: 'dark' },
  { id: 'A107', label: '107', stand: 'A', tier: 'нижний ярус', left: 212, top: 199, width: 25, height: 20, available: false, bgTone: 'light' },
  { id: 'A108', label: '108', stand: 'A', tier: 'нижний ярус', left: 237, top: 199, width: 24, height: 20, available: false, bgTone: 'light' },
  { id: 'A109', label: '109', stand: 'A', tier: 'нижний ярус', left: 261, top: 199, width: 16, height: 20, available: false, bgTone: 'light' },

  // Stand C (upper tier)
  { id: 'C307', label: '307', stand: 'C', tier: 'верхний ярус', left: 85, top: 21, width: 22, height: 28, available: false, bgTone: 'mid' },
  { id: 'C306', label: '306', stand: 'C', tier: 'верхний ярус', left: 107, top: 21, width: 35, height: 28, available: false, bgTone: 'mid' },
  { id: 'C305', label: '305', stand: 'C', tier: 'верхний ярус', left: 142, top: 21, width: 31, height: 28, available: false, bgTone: 'mid' },
  { id: 'C304', label: '304', stand: 'C', tier: 'верхний ярус', left: 173, top: 21, width: 24, height: 28, available: false, bgTone: 'mid' },
  { id: 'C303', label: '303', stand: 'C', tier: 'верхний ярус', left: 197, top: 21, width: 31, height: 28, available: false, bgTone: 'mid' },
  { id: 'C302', label: '302', stand: 'C', tier: 'верхний ярус', left: 228, top: 21, width: 27, height: 28, available: false, bgTone: 'mid' },
  { id: 'C301', label: '301', stand: 'C', tier: 'верхний ярус', left: 255, top: 21, width: 22, height: 28, available: false, bgTone: 'mid' },

  // Stand A (upper tier)
  { id: 'A301', label: '301', stand: 'A', tier: 'верхний ярус', left: 85, top: 221, width: 24, height: 30, available: false, bgTone: 'mid' },
  { id: 'A302', label: '302', stand: 'A', tier: 'верхний ярус', left: 109, top: 221, width: 34, height: 30, available: false, bgTone: 'mid' },
  { id: 'A303-305', label: '303–305', stand: 'A', tier: 'верхний ярус', left: 143, top: 221, width: 76, height: 30, available: false, bgTone: 'closed' },
  { id: 'A306', label: '306', stand: 'A', tier: 'верхний ярус', left: 219, top: 221, width: 34, height: 30, available: false, bgTone: 'mid' },
  { id: 'A307', label: '307', stand: 'A', tier: 'верхний ярус', left: 253, top: 221, width: 24, height: 30, available: false, bgTone: 'mid' },

  // Stand B (left)
  { id: 'B101', label: '101', stand: 'B', tier: 'нижний ярус', left: 69, top: 73, width: 14, height: 24.8, available: false, bgTone: 'light', fontSize: 7.4 },
  { id: 'B301', label: '301', stand: 'B', tier: 'верхний ярус', left: 50, top: 73, width: 19, height: 24.8, available: false, bgTone: 'mid' },
  { id: 'B102', label: '102', stand: 'B', tier: 'нижний ярус', left: 69, top: 97.8, width: 14, height: 24.8, available: false, bgTone: 'light', fontSize: 7.4 },
  { id: 'B302', label: '302', stand: 'B', tier: 'верхний ярус', left: 50, top: 97.8, width: 19, height: 24.8, available: false, bgTone: 'mid' },
  { id: 'B103', label: '103', stand: 'B', tier: 'нижний ярус', left: 69, top: 122.6, width: 14, height: 24.8, available: false, bgTone: 'light', fontSize: 7.4 },
  { id: 'B303', label: '303', stand: 'B', tier: 'верхний ярус', left: 50, top: 122.6, width: 19, height: 24.8, available: false, bgTone: 'mid' },
  { id: 'B104', label: '104', stand: 'B', tier: 'нижний ярус', left: 69, top: 147.4, width: 14, height: 24.8, available: false, bgTone: 'light', fontSize: 7.4 },
  { id: 'B304', label: '304', stand: 'B', tier: 'верхний ярус', left: 50, top: 147.4, width: 19, height: 24.8, available: false, bgTone: 'mid' },
  { id: 'B105', label: '105', stand: 'B', tier: 'нижний ярус', left: 69, top: 172.2, width: 14, height: 24.8, available: false, bgTone: 'light', fontSize: 7.4 },
  { id: 'B305', label: '305', stand: 'B', tier: 'верхний ярус', left: 50, top: 172.2, width: 19, height: 24.8, available: false, bgTone: 'mid' },
  { id: 'B401', label: '401', stand: 'B', tier: 'балкон', left: 27, top: 73, width: 22, height: 31, available: false, bgTone: 'light' },
  { id: 'B402', label: '402', stand: 'B', tier: 'балкон', left: 27, top: 104, width: 22, height: 31, available: false, bgTone: 'light' },
  { id: 'B403', label: '403', stand: 'B', tier: 'балкон', left: 27, top: 135, width: 22, height: 31, available: false, bgTone: 'light' },
  { id: 'B404', label: '404', stand: 'B', tier: 'балкон', left: 27, top: 166, width: 22, height: 31, available: false, bgTone: 'light' },

  // Stand D (right)
  { id: 'D105', label: '105', stand: 'D', tier: 'нижний ярус', left: 279, top: 73, width: 14, height: 24.8, available: false, bgTone: 'light', fontSize: 7.4 },
  { id: 'D305', label: '305', stand: 'D', tier: 'верхний ярус', left: 293, top: 73, width: 19, height: 24.8, available: false, bgTone: 'mid' },
  { id: 'D104', label: '104', stand: 'D', tier: 'нижний ярус', left: 279, top: 97.8, width: 14, height: 24.8, available: false, bgTone: 'light', fontSize: 7.4 },
  { id: 'D304', label: '304', stand: 'D', tier: 'верхний ярус', left: 293, top: 97.8, width: 19, height: 24.8, available: false, bgTone: 'mid' },
  { id: 'D103', label: '103', stand: 'D', tier: 'нижний ярус', left: 279, top: 122.6, width: 14, height: 24.8, available: false, bgTone: 'light', fontSize: 7.4 },
  { id: 'D303', label: '303', stand: 'D', tier: 'верхний ярус', left: 293, top: 122.6, width: 19, height: 24.8, available: false, bgTone: 'mid' },
  { id: 'D102', label: '102', stand: 'D', tier: 'нижний ярус', left: 279, top: 147.4, width: 14, height: 24.8, available: false, bgTone: 'light', fontSize: 7.4 },
  { id: 'D302', label: '302', stand: 'D', tier: 'верхний ярус', left: 293, top: 147.4, width: 19, height: 24.8, available: false, bgTone: 'mid' },
  { id: 'D101', label: '101', stand: 'D', tier: 'нижний ярус', left: 279, top: 172.2, width: 14, height: 24.8, available: false, bgTone: 'light', fontSize: 7.4 },
  { id: 'D301', label: '301', stand: 'D', tier: 'верхний ярус', left: 293, top: 172.2, width: 19, height: 24.8, available: false, bgTone: 'mid' },
  { id: 'D404', label: '404', stand: 'D', tier: 'балкон', left: 313, top: 73, width: 22, height: 31, available: false, bgTone: 'light' },
  { id: 'D403', label: '403', stand: 'D', tier: 'балкон', left: 313, top: 104, width: 22, height: 31, available: false, bgTone: 'light' },
  { id: 'D402', label: '402', stand: 'D', tier: 'балкон', left: 313, top: 135, width: 22, height: 31, available: false, bgTone: 'light' },
  { id: 'D401', label: '401', stand: 'D', tier: 'балкон', left: 313, top: 166, width: 22, height: 31, available: false, bgTone: 'light' },
];

/**
 * Sector C102 seat map (zoomed rows 8–12, seats 7–18).
 * Unavailable seats matched verbatim to Figma screenshots scratch/tickets.png & scratch/states.png.
 */
export const C102_ROWS = [12, 11, 10, 9, 8] as const;
export const C102_SEATS = [7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18] as const;
export const C102_PRICE_RUB = 850;

export const C102_UNAVAILABLE = new Set<string>([
  '12-14',
  '12-17',
  '11-8',
  '11-11',
  '10-13',
  '10-16',
  '9-7',
  '9-10',
  '9-18',
  '8-12',
  '8-15',
]);

/** Full 21-row overview geometry for the C102 minimap (seats per row tapers near bottom). */
export const C102_MINIMAP_ROWS = Array.from({ length: 21 }, (_, idx) => {
  const row = 21 - idx;
  const cols = row >= 17 ? 24 : row >= 12 ? 23 : row >= 6 ? 22 : 20;
  return { row, cols };
});

export const ARENA_ROUTES = [
  {
    mode: 'Автобус',
    place: '«Центральный стадион»',
    detail: 'Около 240 м пешком, 3–4 мин',
  },
  {
    mode: 'Трамвай',
    place: '«Вечный огонь»',
    detail: 'Около 400 м пешком, 5 мин',
  },
  {
    mode: 'Пешком',
    place: 'От метро «Площадь 1905 года»',
    detail: 'Около 1,5 км, 20–25 мин',
  },
] as const;
