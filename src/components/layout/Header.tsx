import { CLUB_CREST, NEXT_MATCH } from '@/data/matches';
import { useAppState } from '@/context/AppStateContext';
import { TACTILE_SPRING, URAL_EASE } from '@/lib/motion';
import { cn } from '@/lib/utils';
import { ArrowRight, ArrowUpRight, Search, ShoppingBag, X } from 'lucide-react';
import { AnimatePresence, motion, useScroll, useMotionValueEvent } from 'motion/react';
import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';

export interface NavItem {
  label: string;
  sectionId?: string;
  href?: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Матчи', sectionId: 'matches' },
  { label: 'Новости', sectionId: 'news' },
  { label: 'Команда', sectionId: 'squad' },
  { label: 'Клуб', href: 'https://fc-ural.ru/klub/o-klube' },
  { label: 'Медиа', href: 'https://fc-ural.ru/media/ural-tv' },
  { label: 'Магазин', sectionId: 'shop' },
];

export function Header({ variant = 'hero' }: { variant?: 'hero' | 'solid' }) {
  const { openSearch, setMobileMenuOpen, cartCount, openShop } = useAppState();
  const [scrolledPastHero, setScrolledPastHero] = useState(false);
  const { scrollY } = useScroll();
  const location = useLocation();
  const navigate = useNavigate();

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setScrolledPastHero(latest > 600);
  });

  const handleNavClick = (item: NavItem) => {
    if (!item.sectionId) return;
    if (location.pathname !== '/') {
      navigate('/', { state: { scrollTo: item.sectionId } });
      return;
    }
    const target = document.getElementById(item.sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  if (variant === 'solid') {
    return (
      <header className="sticky top-0 z-40 border-b border-[#d9d7d0] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between px-4 sm:px-8 lg:px-14">
          <Link to="/" className="flex items-center gap-3 shrink-0 group">
            <img
              src={CLUB_CREST}
              alt="Герб ФК «Урал»"
              className="h-[46px] w-[41px] object-contain transition-transform duration-300 group-hover:scale-105"
            />
            <div className="flex flex-col leading-none">
              <span className="font-display text-[18px] tracking-[-0.007em] text-[#171613]">
                ФК УР<span className="tracking-[0.023em]">А</span>Л
              </span>
              <span className="mt-[2px] text-[9px] font-bold tracking-[0.07em] text-[#171613]">
                ЕКАТЕРИНБУРГ
              </span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-6" aria-label="Основная навигация">
            {NAV_ITEMS.map((item) =>
              item.href ? (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-[44px] items-center px-1 text-[14px] font-semibold tracking-[-0.01em] text-[#171613] transition-colors hover:text-[#eb6120]"
                >
                  {item.label}
                </a>
              ) : (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleNavClick(item)}
                  className="inline-flex h-[44px] cursor-pointer items-center px-1 text-[14px] font-semibold tracking-[-0.01em] text-[#171613] transition-colors hover:text-[#eb6120]"
                >
                  {item.label}
                </button>
              )
            )}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            {cartCount > 0 && (
              <motion.button
                type="button"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={TACTILE_SPRING}
                onClick={() => openShop('home-jersey-26-27')}
                className="inline-flex h-[40px] cursor-pointer items-center gap-1.5 rounded-full border border-[#d5d3cd] bg-[#f3f2ee] px-3 text-[13px] font-bold text-[#171613] transition-colors hover:border-[#171613]"
                aria-label={`Корзина: ${cartCount}`}
              >
                <ShoppingBag className="h-4 w-4" />
                <span className="tabular-nums">{cartCount}</span>
              </motion.button>
            )}
            <button
              type="button"
              onClick={openSearch}
              aria-label="Поиск по сайту"
              className="hidden sm:inline-flex h-[44px] w-[44px] cursor-pointer items-center justify-center rounded-full text-[#171613] transition-colors hover:bg-[#f3f2ee]"
            >
              <Search className="h-[18px] w-[18px]" strokeWidth={2.2} />
            </button>
            <Link
              to="/tickets"
              className="inline-flex h-[40px] sm:h-[42px] items-center gap-2.5 rounded-full bg-[#181715] px-4 sm:px-5 text-[13px] sm:text-[14px] font-bold text-[#fefefe] transition-colors hover:bg-[#2b2a29]"
            >
              <span>Билеты</span>
              <ArrowUpRight className="h-4 w-4 hidden sm:block" />
            </Link>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Открыть меню"
              className="inline-flex lg:hidden h-[40px] cursor-pointer items-center rounded-full border border-[#171613] bg-white px-3.5 text-[13px] font-bold text-[#171613]"
            >
              Меню
            </button>
          </div>
        </div>
      </header>
    );
  }

  return (
    <>
      {/* In-hero header (desktop + mobile) */}
      <header className="relative z-20 flex h-[64px] w-full items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5 sm:gap-3.5 shrink-0 group">
          <img
            src={CLUB_CREST}
            alt="Герб ФК «Урал»"
            className="h-[46px] w-[41px] sm:h-[60px] sm:w-[53.68px] object-contain transition-transform duration-300 group-hover:scale-105"
          />
          <div className="flex flex-col leading-none text-[#171613]">
            <span className="font-display text-[17px] sm:text-[21px] tracking-[-0.007em]">
              ФК УР<span className="tracking-[0.023em]">А</span>Л
            </span>
            <span className="mt-[2px] text-[9px] sm:text-[10.5px] font-bold tracking-[0.07em]">
              ЕКАТЕРИНБУРГ
            </span>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-4" aria-label="Основная навигация">
          {NAV_ITEMS.map((item) =>
            item.href ? (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-[44px] items-center px-2 text-[16px] font-semibold tracking-[-0.01em] text-[#171613] transition-opacity hover:opacity-65"
              >
                {item.label}
              </a>
            ) : (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNavClick(item)}
                className="inline-flex h-[44px] cursor-pointer items-center px-2 text-[16px] font-semibold tracking-[-0.01em] text-[#171613] transition-opacity hover:opacity-65"
              >
                {item.label}
              </button>
            )
          )}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3.5">
          {cartCount > 0 && (
            <motion.button
              type="button"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={TACTILE_SPRING}
              onClick={() => openShop('home-jersey-26-27')}
              className="hidden sm:inline-flex h-[44px] cursor-pointer items-center gap-1.5 rounded-full bg-white/90 px-3.5 text-[14px] font-bold text-[#171613] shadow-sm transition-colors hover:bg-white"
              aria-label={`Корзина: ${cartCount}`}
            >
              <ShoppingBag className="h-4 w-4" />
              <span className="tabular-nums">{cartCount}</span>
            </motion.button>
          )}
          <button
            type="button"
            onClick={openSearch}
            aria-label="Поиск по сайту"
            className="hidden sm:inline-flex h-[44px] w-[44px] cursor-pointer items-center justify-center rounded-full text-[#171613] transition-colors hover:bg-[#171613]/10"
          >
            <Search className="h-[20px] w-[20px]" strokeWidth={2.2} />
          </button>
          <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.96 }} transition={TACTILE_SPRING}>
            <Link
              to="/tickets"
              className="inline-flex h-[38px] sm:h-[46px] items-center gap-2 sm:gap-[18px] rounded-full bg-[#181715] px-4 sm:px-5 text-[13px] sm:text-[15px] font-bold tracking-[-0.015em] text-[#fefefe] transition-colors hover:bg-[#2b2a29]"
            >
              <span>Билеты</span>
              <ArrowUpRight className="hidden sm:block h-[18px] w-[18px]" strokeWidth={2.2} />
            </Link>
          </motion.div>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Открыть меню"
            className="inline-flex lg:hidden h-[38px] cursor-pointer items-center rounded-full border border-[#171613] bg-transparent px-3.5 text-[13px] font-bold text-[#171613] transition-colors hover:bg-[#171613]/10"
          >
            Меню
          </button>
        </div>
      </header>

      {/* Sticky compact bar appearing after Hero */}
      <AnimatePresence>
        {scrolledPastHero && (
          <motion.div
            initial={{ y: '-100%', opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: '-100%', opacity: 0 }}
            transition={{ duration: 0.28, ease: URAL_EASE }}
            className="fixed inset-x-0 top-0 z-40 border-b border-[#d5d3cd] bg-[#f3f2ee]/92 backdrop-blur-md"
          >
            <div className="mx-auto flex h-[60px] max-w-[1440px] items-center justify-between px-4 sm:px-8 lg:px-14">
              <Link to="/" className="flex items-center gap-2.5 shrink-0">
                <img src={CLUB_CREST} alt="" className="h-[38px] w-[34px] object-contain" />
                <span className="font-display text-[17px] tracking-[-0.007em] text-[#171613]">
                  ФК УР<span className="tracking-[0.023em]">А</span>Л
                </span>
              </Link>

              <nav className="hidden lg:flex items-center gap-5" aria-label="Навигация при прокрутке">
                {NAV_ITEMS.map((item) =>
                  item.href ? (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[14px] font-semibold text-[#171613] transition-colors hover:text-[#eb6120]"
                    >
                      {item.label}
                    </a>
                  ) : (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => handleNavClick(item)}
                      className="cursor-pointer text-[14px] font-semibold text-[#171613] transition-colors hover:text-[#eb6120]"
                    >
                      {item.label}
                    </button>
                  )
                )}
              </nav>

              <div className="flex items-center gap-2 sm:gap-3">
                {cartCount > 0 && (
                  <button
                    type="button"
                    onClick={() => openShop('home-jersey-26-27')}
                    className="inline-flex h-[36px] cursor-pointer items-center gap-1.5 rounded-full border border-[#d5d3cd] bg-white px-3 text-[13px] font-bold text-[#171613]"
                  >
                    <ShoppingBag className="h-3.5 w-3.5" />
                    <span className="tabular-nums">{cartCount}</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={openSearch}
                  aria-label="Поиск по сайту"
                  className="hidden sm:inline-flex h-[38px] w-[38px] cursor-pointer items-center justify-center rounded-full text-[#171613] transition-colors hover:bg-[#e5e3dc]"
                >
                  <Search className="h-[17px] w-[17px]" strokeWidth={2.2} />
                </button>
                <Link
                  to="/tickets"
                  className="inline-flex h-[38px] items-center gap-2 rounded-full bg-[#181715] px-4 text-[13px] font-bold text-[#fefefe] transition-colors hover:bg-[#eb6120] hover:text-[#171613]"
                >
                  <span>Билеты</span>
                  <ArrowUpRight className="hidden sm:block h-4 w-4" />
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(true)}
                  className="inline-flex lg:hidden h-[38px] cursor-pointer items-center rounded-full border border-[#171613] px-3.5 text-[13px] font-bold text-[#171613]"
                >
                  Меню
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/**
 * Mobile full-screen menu matching Figma UI states spec (187:32).
 */
export function MobileMenuOverlay() {
  const { isMobileMenuOpen, setMobileMenuOpen } = useAppState();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isMobileMenuOpen, setMobileMenuOpen]);

  const handleLink = (item: NavItem) => {
    setMobileMenuOpen(false);
    if (!item.sectionId) return;
    if (location.pathname !== '/') {
      navigate('/', { state: { scrollTo: item.sectionId } });
      return;
    }
    window.setTimeout(() => {
      document.getElementById(item.sectionId!)?.scrollIntoView({ behavior: 'smooth' });
    }, 80);
  };

  return (
    <AnimatePresence>
      {isMobileMenuOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Мобильное меню"
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.28, ease: URAL_EASE }}
          className="fixed inset-0 z-50 flex flex-col bg-white overflow-y-auto drawer-scroll"
          data-lenis-prevent
        >
          {/* Orange top bar per 187:32 */}
          <div className="flex h-[68px] shrink-0 items-center justify-between bg-[#eb6120] px-4">
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2.5"
            >
              <img src={CLUB_CREST} alt="" className="h-[42px] w-[38px] object-contain" />
              <div className="flex flex-col leading-none text-[#171613]">
                <span className="font-display text-[17px]">ФК УРАЛ</span>
                <span className="mt-0.5 text-[9px] font-bold tracking-[0.07em]">ЕКАТЕРИНБУРГ</span>
              </div>
            </Link>
            <div className="flex items-center gap-2">
              <Link
                to="/tickets"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex h-[38px] items-center rounded-full bg-[#181715] px-4 text-[13px] font-bold text-white"
              >
                Билеты
              </Link>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Закрыть меню"
                className="inline-flex h-[38px] cursor-pointer items-center gap-1 rounded-full border border-[#171613] px-3.5 text-[13px] font-bold text-[#171613]"
              >
                <span>Закрыть</span>
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="flex flex-1 flex-col justify-between px-5 pt-7 pb-6">
            <div>
              <p className="font-display text-[32px] leading-none text-[#171613] mb-4">МЕНЮ</p>
              <ul className="divide-y divide-[#d5d3cd]">
                {NAV_ITEMS.map((item, idx) => (
                  <motion.li
                    key={item.label}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * idx + 0.08, duration: 0.28, ease: URAL_EASE }}
                  >
                    {item.href ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noreferrer"
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex h-[56px] items-center justify-between text-[22px] font-bold text-[#171613] transition-colors hover:text-[#eb6120]"
                      >
                        <span>{item.label}</span>
                        <ArrowRight className="h-5 w-5" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleLink(item)}
                        className="flex h-[56px] w-full cursor-pointer items-center justify-between text-left text-[22px] font-bold text-[#171613] transition-colors hover:text-[#eb6120]"
                      >
                        <span>{item.label}</span>
                        <ArrowRight className="h-5 w-5" />
                      </button>
                    )}
                  </motion.li>
                ))}
              </ul>
            </div>

            {/* Bottom pinned next-match card per 187:32 */}
            <div className="mt-8 rounded-[6px] bg-[#b7b5af]/40 p-4">
              <p className="text-[11px] font-semibold tracking-[0.04em] text-[#5f5e59] mb-1">
                ФК «УРАЛ» · ЕКАТЕРИНБУРГ
              </p>
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="font-display text-[17px] text-[#171613]">БЛИЖАЙШИЙ МАТЧ</span>
                <span className="rounded-[2px] bg-[#181715] px-2 py-0.5 text-[10px] font-bold text-[#fefefe] whitespace-nowrap">
                  {NEXT_MATCH.venue}НОЙ МАТЧ
                </span>
              </div>
              <p className="text-[12px] font-semibold text-[#5f5e59] mb-1">
                ЛИГА PARI · {NEXT_MATCH.tour} · {NEXT_MATCH.city?.toUpperCase()}
              </p>
              <p className="font-display text-[22px] text-[#171613] mb-3">
                {NEXT_MATCH.dateFull.toUpperCase()}
              </p>
              <div className={cn('flex items-center justify-between gap-3 pt-2 border-t border-[#171613]/15')}>
                <div className="flex items-center gap-2">
                  <img src={NEXT_MATCH.homeLogo} alt={NEXT_MATCH.homeTeam} className="h-9 w-9 object-contain" />
                  <span className="text-[13px] font-bold">{NEXT_MATCH.homeTeam}</span>
                </div>
                <span className="font-display text-[14px] text-[#5f5e59]">VS</span>
                <div className="flex items-center gap-2">
                  <span className="text-[13px] font-bold">{NEXT_MATCH.awayTeam}</span>
                  <img src={NEXT_MATCH.awayLogo} alt={NEXT_MATCH.awayTeam} className="h-9 w-9 object-contain" />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
