import { asset } from '@/lib/utils';

export interface StandingRow {
  rank: number;
  team: string;
  logo: string;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  goals: string;
  points: number;
  isUral?: boolean;
}

export const STANDINGS: StandingRow[] = [
  { rank: 1, team: 'Нижний Новгород', logo: asset('assets/4e4ab73526ab7dc6.png'), played: 21, won: 17, drawn: 2, lost: 2, goals: '61:17', points: 53 },
  { rank: 2, team: 'Урал', logo: asset('assets/28346eee7da37675.svg'), played: 21, won: 12, drawn: 6, lost: 3, goals: '34:12', points: 42, isUral: true },
  { rank: 3, team: 'Торпедо М', logo: asset('assets/238ba3d31fbd9ad6.png'), played: 21, won: 12, drawn: 5, lost: 4, goals: '33:16', points: 41 },
  { rank: 4, team: 'Сочи', logo: asset('assets/1cf68f7175ac1d8e.png'), played: 21, won: 11, drawn: 5, lost: 5, goals: '29:22', points: 38 },
  { rank: 5, team: 'Велес', logo: asset('assets/467eced74a12e283.png'), played: 21, won: 10, drawn: 5, lost: 6, goals: '30:27', points: 35 },
  { rank: 6, team: 'Спартак Кострома', logo: asset('assets/3110a0ddc3d3eaf2.png'), played: 21, won: 9, drawn: 5, lost: 7, goals: '28:28', points: 32 },
  { rank: 7, team: 'Челябинск', logo: asset('assets/4fb4dbdf94a537ff.png'), played: 21, won: 9, drawn: 3, lost: 9, goals: '31:30', points: 30 },
  { rank: 8, team: 'Шинник', logo: asset('assets/24cebb6bee4ad093.png'), played: 21, won: 6, drawn: 11, lost: 4, goals: '23:21', points: 29 },
  { rank: 9, team: 'Волга Ул', logo: asset('assets/2ef9aff65023cd4e.png'), played: 21, won: 8, drawn: 4, lost: 9, goals: '27:29', points: 28 },
  { rank: 10, team: 'Ротор', logo: asset('assets/8f563ccd40cb1843.png'), played: 21, won: 6, drawn: 8, lost: 7, goals: '27:22', points: 26 },
  { rank: 11, team: 'Уфа', logo: asset('assets/c0b2bd5774f966ed.png'), played: 21, won: 5, drawn: 9, lost: 7, goals: '24:27', points: 24 },
  { rank: 12, team: 'Арсенал', logo: asset('assets/9a32ff1f4b3c1625.png'), played: 21, won: 5, drawn: 8, lost: 8, goals: '25:40', points: 23 },
  { rank: 13, team: 'СКА-Хабаровск', logo: asset('assets/338913945c496149.png'), played: 21, won: 5, drawn: 5, lost: 11, goals: '25:33', points: 20 },
  { rank: 14, team: 'Текстильщик', logo: asset('assets/63c3d6dfcd4b0fc7.png'), played: 21, won: 4, drawn: 7, lost: 10, goals: '20:35', points: 19 },
  { rank: 15, team: 'Нефтехимик', logo: asset('assets/10e30875ff8f38fa.png'), played: 21, won: 5, drawn: 4, lost: 12, goals: '16:29', points: 19 },
  { rank: 16, team: 'Енисей', logo: asset('assets/5c818deabf4ab2fd.png'), played: 21, won: 4, drawn: 7, lost: 10, goals: '23:39', points: 19 },
  { rank: 17, team: 'КАМАЗ', logo: asset('assets/63b36b6fd820f83a.png'), played: 21, won: 4, drawn: 6, lost: 11, goals: '26:39', points: 18 },
  { rank: 18, team: 'Ленинградец', logo: asset('assets/b0ab74bb3655e615.png'), played: 21, won: 4, drawn: 6, lost: 11, goals: '18:34', points: 18 },
];
