import { asset } from '@/lib/utils';

export interface MatchItem {
  id: string;
  tour: string;
  venue: 'ДОМА' | 'ВЫЕЗД';
  dateLabel: string;
  dateShort: string;
  dateFull: string;
  homeTeam: string;
  homeLogo: string;
  awayTeam: string;
  awayLogo: string;
  homeScore: string;
  awayScore: string;
  isNext?: boolean;
  isPast?: boolean;
  city?: string;
  stadium?: string;
  canBuyTickets?: boolean;
}

export const CLUB_CREST = asset('assets/d30393da9a1c3681.svg');
export const CLUB_CREST_DARK = asset('assets/0008e3c75a181b9d.svg');
export const CLUB_CREST_ALT = asset('assets/1e946c9409592dc8.svg');
export const CLUB_CREST_FOOTER = asset('assets/65bdf4325e6e4a43.svg');
export const CLUB_CREST_HOME = asset('assets/a9cd4509dce2b8f2.svg');
export const CLUB_CREST_TABLE = asset('assets/28346eee7da37675.svg');
export const CLUB_CREST_TICKET = asset('assets/426dd52097d9cea7.svg');

export const MATCHES: MatchItem[] = [
  {
    id: 'enisey-ural',
    tour: '21-Й ТУР',
    venue: 'ВЫЕЗД',
    dateLabel: '6 ДЕКАБРЯ',
    dateShort: '6 декабря',
    dateFull: '6 декабря 2026',
    homeTeam: 'Енисей',
    homeLogo: asset('assets/5c818deabf4ab2fd.png'),
    awayTeam: 'Урал',
    awayLogo: asset('assets/d6d135338e91a4f6.svg'),
    homeScore: '0',
    awayScore: '0',
    isPast: true,
    city: 'Красноярск',
  },
  {
    id: 'torpedo-ural',
    tour: '22-Й ТУР',
    venue: 'ВЫЕЗД',
    dateLabel: '5–8 МАРТА',
    dateShort: '5–8 марта',
    dateFull: '5–8 марта 2027',
    homeTeam: 'Торпедо М',
    homeLogo: asset('assets/238ba3d31fbd9ad6.png'),
    awayTeam: 'Урал',
    awayLogo: asset('assets/0008e3c75a181b9d.svg'),
    homeScore: '–',
    awayScore: '–',
    isNext: true,
    city: 'Москва',
  },
  {
    id: 'tekstilshchik-ural',
    tour: '23-Й ТУР',
    venue: 'ВЫЕЗД',
    dateLabel: '12–15 МАРТА',
    dateShort: '12–15 марта',
    dateFull: '12–15 марта 2027',
    homeTeam: 'Текстильщик',
    homeLogo: asset('assets/63c3d6dfcd4b0fc7.png'),
    awayTeam: 'Урал',
    awayLogo: asset('assets/0008e3c75a181b9d.svg'),
    homeScore: '–',
    awayScore: '–',
    city: 'Иваново',
  },
  {
    id: 'spartak-kostroma',
    tour: '24-Й ТУР',
    venue: 'ДОМА',
    dateLabel: '19–21 МАРТА',
    dateShort: '19–21 марта',
    dateFull: '19–21 марта 2027',
    homeTeam: 'Урал',
    homeLogo: asset('assets/a9cd4509dce2b8f2.svg'),
    awayTeam: 'Спартак Кострома',
    awayLogo: asset('assets/3110a0ddc3d3eaf2.png'),
    homeScore: '–',
    awayScore: '–',
    city: 'Екатеринбург',
    stadium: 'Екатеринбург Арена · ул. Репина, 5',
    canBuyTickets: true,
  },
];

export const SPRING_TICKET_MATCHES = MATCHES.filter((m) => !m.isPast);
export const NEXT_MATCH = MATCHES.find((m) => m.isNext)!;
export const NEXT_HOME_MATCH = MATCHES.find((m) => m.canBuyTickets)!;
