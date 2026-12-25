import { asset } from '@/lib/utils';

export interface PartnerItem {
  name: string;
  logo: string;
  href: string;
  sizeClass: string;
  blendClass?: string;
}

export const PARTNERS: PartnerItem[] = [
  {
    name: 'ТМК',
    logo: asset('assets/62d81c50a45c052d.png'),
    href: 'https://www.tmk-group.ru',
    sizeClass: 'w-[168px] sm:w-[190px] max-h-[68px] sm:max-h-[76px]',
  },
  {
    name: 'Группа «Синара»',
    logo: asset('assets/ae5010fe3d5e1dcf.png'),
    href: 'https://sinara-group.com',
    sizeClass: 'w-[132px] sm:w-[146px] max-h-[68px] sm:max-h-[76px]',
  },
  {
    name: 'Банк Синара',
    logo: asset('assets/fbb668401552024a.png'),
    href: 'https://sinara.ru',
    sizeClass: 'w-[148px] sm:w-[168px] max-h-[68px] sm:max-h-[76px]',
  },
  {
    name: 'Синара–Девелопмент',
    logo: asset('assets/partners/sinara-dev.png'),
    href: 'https://www.sinara-development.ru',
    sizeClass: 'max-h-[42px] sm:max-h-[46px] max-w-[155px]',
  },
  {
    name: 'Газэнергобанк',
    logo: asset('assets/partners/gazenergobank.png'),
    href: 'https://gebank.ru',
    sizeClass: 'w-[180px] sm:w-[200px] max-h-[32px]',
  },
  {
    name: 'БЕТСИТИ',
    logo: asset('assets/partners/betcity.png'),
    href: 'https://betcity.ru',
    sizeClass: 'max-h-[34px] sm:max-h-[38px] max-w-[148px]',
  },
  {
    name: 'Контур',
    logo: asset('assets/c11934100c43f9e4.png'),
    href: 'https://kontur.ru',
    sizeClass: 'w-[122px] sm:w-[136px] max-h-[68px] sm:max-h-[76px]',
  },
  {
    name: 'Уральские авиалинии',
    logo: asset('assets/partners/ural-airlines.png'),
    href: 'https://www.uralairlines.ru',
    sizeClass: 'max-h-[52px] sm:max-h-[58px] max-w-[136px]',
  },
  {
    name: 'Черноголовка',
    logo: asset('assets/5cfd79b13927da63.png'),
    href: 'https://chernogolovka.com',
    sizeClass: 'w-[118px] sm:w-[132px] max-h-[68px] sm:max-h-[76px]',
  },
  {
    name: 'МегаФон',
    logo: asset('assets/partners/megafon.png'),
    href: 'https://corp.megafon.ru',
    sizeClass: 'max-h-[52px] sm:max-h-[58px] max-w-[140px]',
  },
  {
    name: 'Сима-ленд',
    logo: asset('assets/partners/sima-land.jpg'),
    href: 'https://www.sima-land.ru',
    sizeClass: 'max-h-[50px] sm:max-h-[56px] max-w-[110px]',
    blendClass: 'mix-blend-multiply',
  },
  {
    name: 'ТРЦ «Гринвич»',
    logo: asset('assets/partners/grinvich.jpg'),
    href: 'https://www.grinvich.com',
    sizeClass: 'max-h-[44px] sm:max-h-[50px] max-w-[155px]',
    blendClass: 'mix-blend-multiply',
  },
  {
    name: 'SEVEN SIX',
    logo: asset('assets/partners/seven-six.png'),
    href: 'https://sevensix.sport',
    sizeClass: 'max-h-[50px] sm:max-h-[56px] max-w-[80px]',
  },
  {
    name: 'PRINZIP',
    logo: asset('assets/partners/prinzip.png'),
    href: 'https://prinzip.su',
    sizeClass: 'max-h-[30px] sm:max-h-[34px] max-w-[168px]',
  },
  {
    name: 'Стройтэк',
    logo: asset('assets/partners/stroytek.png'),
    href: 'https://stroytek-ek.ru',
    sizeClass: 'max-h-[68px] sm:max-h-[76px] max-w-[165px]',
  },
  {
    name: 'Ювелирный дом CHAMOVSKIKH',
    logo: asset('assets/partners/chamovskikh.png'),
    href: 'https://chamovskikh.com',
    sizeClass: 'w-[195px] sm:w-[215px] max-h-[24px]',
  },
  {
    name: 'USTA Catering',
    logo: asset('assets/partners/usta-catering.png'),
    href: 'https://usta-catering.ru',
    sizeClass: 'max-h-[54px] sm:max-h-[60px] max-w-[110px]',
  },
  {
    name: 'БРОЗЭКС',
    logo: asset('assets/partners/brozex.png'),
    href: 'https://www.brozex.com',
    sizeClass: 'max-h-[46px] sm:max-h-[52px] max-w-[136px]',
  },
  {
    name: 'Ирбитский Молочный Завод',
    logo: asset('assets/partners/irbit-milk.png'),
    href: 'https://vk.com/irbitmz',
    sizeClass: 'max-h-[48px] sm:max-h-[54px] max-w-[78px]',
  },
  {
    name: 'ПАРИ',
    logo: asset('assets/partners/pari.png'),
    href: 'https://pari.ru',
    sizeClass: 'max-h-[34px] sm:max-h-[38px] max-w-[145px]',
  },
  {
    name: 'ФНЛ',
    logo: asset('assets/partners/fnl.png'),
    href: 'https://fnl.pro',
    sizeClass: 'max-h-[36px] sm:max-h-[40px] max-w-[152px]',
  },
];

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
