import { asset } from '@/lib/utils';

export const PARTNERS = [
  { name: 'ТМК', logo: asset('assets/62d81c50a45c052d.png'), widthClass: 'w-[195px]' },
  { name: 'Группа Синара', logo: asset('assets/ae5010fe3d5e1dcf.png'), widthClass: 'w-[146px]' },
  { name: 'Банк Синара', logo: asset('assets/fbb668401552024a.png'), widthClass: 'w-[168px]' },
  { name: 'Контур', logo: asset('assets/c11934100c43f9e4.png'), widthClass: 'w-[136px]' },
  { name: 'Черноголовка', logo: asset('assets/5cfd79b13927da63.png'), widthClass: 'w-[132px]' },
] as const;

export const FOOTER_COLUMNS = [
  {
    title: 'Клуб',
    links: [
      { label: 'История', href: 'https://fc-ural.ru/klub/istoriya' },
      { label: 'Команда', href: 'https://fc-ural.ru/glavnaya-komanda/igroki' },
      { label: 'Академия', href: 'https://fc-ural.ru/shkola/postuplenie' },
      { label: 'Контакты', href: 'https://fc-ural.ru/klub/kontakty' },
    ],
  },
  {
    title: 'Болельщикам',
    links: [
      { label: 'Билеты', href: 'https://fc-ural.ru/bilety/bilety' },
      { label: 'Абонементы', href: 'https://fc-ural.ru/bilety/abonementy' },
      { label: 'Экскурсии', href: 'https://fc-ural.ru/bolelschiki/ekskursii-po-ekaterinburg-arene' },
      { label: 'Магазин', href: 'https://shop.fc-ural.ru/' },
      { label: 'Доступность арены', href: 'https://fc-ural.ru/bolelschiki/informatsiya-dlya-malomobilnykh-zriteley' },
    ],
  },
  {
    title: 'Медиа',
    links: [
      { label: 'Урал-ТВ', href: 'https://fc-ural.ru/media/ural-tv' },
      { label: 'Фотогалерея', href: 'https://fc-ural.ru/media/foto' },
    ],
  },
] as const;

export const SOCIAL_LINKS = [
  { name: 'ВКонтакте', href: 'https://vk.com/fc_ue', icon: asset('assets/1eb333c7a38d80c4.svg'), sizeClass: 'w-[25px] h-[14.25px]' },
  { name: 'Одноклассники', href: 'https://ok.ru/fcue', icon: asset('assets/9d1796b1b2bae588.svg'), sizeClass: 'w-[12.55px] h-[21px]' },
  { name: 'Telegram', href: 'https://t.me/fc_uralEkb', icon: asset('assets/8822af589238d3cf.svg'), sizeClass: 'w-[22px] h-[19.16px]' },
  { name: 'MAX', href: 'https://max.ru/fc_ue', icon: asset('assets/bf61dbc927827352.svg'), sizeClass: 'w-[24px] h-[24px]' },
] as const;
