import { asset } from '@/lib/utils';

export interface ShopProduct {
  id: string;
  category: string;
  name: string;
  drawerLines: [string, string];
  priceRub: number;
  image: string;
  caption: string;
  cropClass: string;
  url: string;
  hasQuickView: boolean;
  specs: { label: string; value: string }[];
  sizes: string[];
}

export const SHOP_PRODUCTS: ShopProduct[] = [
  {
    id: 'home-jersey-26-27',
    category: 'Игровая форма',
    name: 'Домашняя футболка 26/27',
    drawerLines: ['ДОМАШНЯЯ', 'ФУТБОЛКА'],
    priceRub: 4190,
    image: asset('assets/3344640b42934818.png'),
    caption: 'Форма первой команды',
    cropClass: 'absolute h-[128.41%] left-[-26.57%] max-w-none top-[-1.28%] w-[153.14%]',
    url: 'https://shop.fc-ural.ru/catalog/igr_forma/2000000062525.html',
    hasQuickView: true,
    specs: [
      { label: 'Сезон', value: '2026/27' },
      { label: 'Бренд', value: 'KELME' },
      { label: 'Цвет', value: 'Оранжевый' },
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
  },
  {
    id: 'crest-cap',
    category: 'Атрибутика',
    name: 'Бейсболка с гербом',
    drawerLines: ['БЕЙСБОЛКА', 'С ГЕРБОМ'],
    priceRub: 1690,
    image: asset('assets/d5618f7c50f063ab.png'),
    caption: 'Атрибутика клуба',
    cropClass: 'absolute h-[108.34%] left-[-14.6%] max-w-none top-[-4.33%] w-[129.2%]',
    url: 'https://shop.fc-ural.ru/catalog/atributika/2000000045863.html',
    hasQuickView: false,
    specs: [
      { label: 'Коллекция', value: 'Базовая' },
      { label: 'Размер', value: 'Универсальный' },
      { label: 'Цвет', value: 'Чёрный' },
    ],
    sizes: ['ONE SIZE'],
  },
  {
    id: 'padel-racket',
    category: 'Сувениры',
    name: 'Ракетка для падела',
    drawerLines: ['РАКЕТКА', 'ДЛЯ ПАДЕЛА'],
    priceRub: 19990,
    image: asset('assets/b33e22de6be4ccdd.png'),
    caption: 'Официальный мерч',
    cropClass: 'absolute h-[128.41%] left-[-26.57%] max-w-none top-[-0.64%] w-[153.14%]',
    url: 'https://shop.fc-ural.ru/catalog/suveniry/2000000061481.html',
    hasQuickView: false,
    specs: [
      { label: 'Серия', value: 'Сувениры' },
      { label: 'Клуб', value: 'ФК «Урал»' },
      { label: 'Цвет', value: 'Оранжевый' },
    ],
    sizes: ['ONE SIZE'],
  },
];
