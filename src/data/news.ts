import { asset } from '@/lib/utils';

export interface NewsItem {
  id: string;
  tag: string;
  dateLabel: string;
  title: string;
  image: string;
  url: string;
  featured?: boolean;
  metaLine?: string;
  score?: string;
  matchLine?: string;
  city?: string;
  lead?: string;
  moments?: { minute: string; text: string }[];
}

export const NEWS_ITEMS: NewsItem[] = [
  {
    id: 'enisey-ural',
    tag: 'ИТОГ МАТЧА',
    dateLabel: '6 декабря 2026',
    metaLine: '6 ДЕК 2026 · 21-Й ТУР · 0:0',
    title: '«Урал» сыграл вничью с «Енисеем» в Красноярске',
    image: asset('assets/news-enisey-ural.jpg'),
    url: 'https://fc-ural.ru/novosti/glavnaya-komanda/ural-sygral-vnichyu-s-eniseem-v-krasnoyarske',
    featured: true,
    score: '0:0',
    matchLine: 'Енисей — Урал',
    city: 'Красноярск',
    lead: '«Урал» уходит на зимнюю паузу вторым: после 21 тура у команды 42 очка.',
    moments: [
      {
        minute: '74′',
        text: 'Антипин отбил удар Ишкова и не дал Секуличу забить на добивании.',
      },
      {
        minute: '79′',
        text: 'Леонардо пробил в касание после передачи Ишкова. Масловский заблокировал удар.',
      },
    ],
  },
  {
    id: 'kalashnikov-73',
    tag: 'КЛУБ',
    dateLabel: '17 ДЕК 2026 · КЛУБ',
    title: 'Владимиру Калашникову исполнилось 73 года',
    image: asset('assets/c7d3aa35cdc75fe7.png'),
    url: 'https://fc-ural.ru/novosti/klub/vladimiru-kalashnikovu-goda',
  },
  {
    id: 'nevyansk-visit',
    tag: 'КЛУБ',
    dateLabel: '10 ДЕК 2026 · КЛУБ',
    title: '«Урал» навестил ребят в Невьянске',
    image: asset('assets/eecf1bb2a5984e65.png'),
    url: 'https://fc-ural.ru/novosti/klub/navestili-rebyat-iz-nevyanska',
  },
  {
    id: 'calendars-2027',
    tag: 'БОЛЕЛЬЩИКИ',
    dateLabel: '9 ДЕК 2026 · БОЛЕЛЬЩИКИ',
    title: 'Календари «Урала» на 2027 год в продаже',
    image: asset('assets/1232a20e5a98b14e.png'),
    url: 'https://fc-ural.ru/novosti/bolelschiki/novye-kalendari-urala-v-prodazhe',
  },
];
