import { AnimatedNumber } from '@/components/motion/AnimatedNumber';
import { Reveal } from '@/components/motion/Reveal';
import { MATCHES, NEXT_HOME_MATCH } from '@/data/matches';
import { STANDINGS } from '@/data/standings';
import { TACTILE_SPRING, URAL_EASE } from '@/lib/motion';
import { cn } from '@/lib/utils';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { Link } from 'react-router';

function StandingsTableBlock({ rows }: { rows: typeof STANDINGS }) {
  return (
    <div className="w-full">
      <div className="flex h-[40px] items-center bg-[#181715] px-3.5 text-[12px] sm:text-[14px] font-bold tracking-[0.02em] text-[#fefefe]">
        <span className="w-[30px] sm:w-[34px] shrink-0">№</span>
        <span className="min-w-0 flex-1">КОМАНДА</span>
        <span className="w-[32px] sm:w-[43px] shrink-0 text-center">И</span>
        <span className="hidden sm:inline-block w-[43px] shrink-0 text-center">В</span>
        <span className="hidden sm:inline-block w-[43px] shrink-0 text-center">Н</span>
        <span className="hidden sm:inline-block w-[43px] shrink-0 text-center">П</span>
        <span className="w-[58px] sm:w-[79px] shrink-0 text-center">МЯЧИ</span>
        <span className="w-[44px] sm:w-[54px] shrink-0 text-center">ОЧКИ</span>
      </div>
      <div className="divide-y divide-[#d5d3cd] border-b border-[#d5d3cd]">
        {rows.map((row) => (
          <div
            key={row.team}
            className={cn(
              'flex min-h-[54px] items-center px-3.5 py-2 transition-colors',
              row.isUral
                ? 'bg-[#eb6120] text-[#171613] font-bold'
                : 'bg-transparent text-[#171613] hover:bg-white/70'
            )}
          >
            <span
              className={cn(
                'w-[30px] sm:w-[34px] shrink-0 text-[15px] sm:text-[16px] tabular-nums',
                row.isUral ? 'font-bold text-[#171613]' : 'font-semibold text-[#5f5e59]'
              )}
            >
              {row.rank}
            </span>
            <div className="flex min-w-0 flex-1 items-center gap-2.5 sm:gap-3 pr-2">
              <img
                src={row.logo}
                alt={row.team}
                loading="lazy"
                className="h-[26px] w-[26px] sm:h-[28px] sm:w-[28px] shrink-0 object-contain"
              />
              <span
                className={cn(
                  'leading-[1.15] text-[14px] sm:text-[17px] tracking-[-0.015em] sm:truncate',
                  row.isUral ? 'font-bold' : 'font-semibold'
                )}
              >
                {row.team}
              </span>
            </div>
            <span className="w-[32px] sm:w-[43px] shrink-0 text-center text-[14px] sm:text-[16px] tabular-nums">
              {row.played}
            </span>
            <span className="hidden sm:inline-block w-[43px] shrink-0 text-center text-[16px] tabular-nums">
              {row.won}
            </span>
            <span className="hidden sm:inline-block w-[43px] shrink-0 text-center text-[16px] tabular-nums">
              {row.drawn}
            </span>
            <span className="hidden sm:inline-block w-[43px] shrink-0 text-center text-[16px] tabular-nums">
              {row.lost}
            </span>
            <span className="w-[58px] sm:w-[79px] shrink-0 text-center text-[14px] sm:text-[16px] tabular-nums">
              {row.goals}
            </span>
            <span className="w-[44px] sm:w-[54px] shrink-0 text-center text-[16px] sm:text-[19px] font-extrabold tabular-nums">
              {row.points}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function SeasonSection() {
  const [mobileTab, setMobileTab] = useState<'calendar' | 'table'>('calendar');
  const firstHalf = STANDINGS.slice(0, 9);
  const secondHalf = STANDINGS.slice(9, 18);

  return (
    <section id="matches" className="w-full scroll-mt-16">
      {/* Mobile unified segmented switcher (matches 275:9273 mobile screens) */}
      <div className="block md:hidden bg-white px-4 pt-10 pb-2">
        <div className="mb-4 flex items-baseline justify-between">
          <h2 className="font-display text-[36px] leading-[1.08] tracking-[-0.012em] text-[#171613]">
            {mobileTab === 'calendar' ? 'МАТЧИ' : 'ТАБЛИЦА'}
          </h2>
          <span className="text-[13px] font-bold text-[#5f5e59]">2026/27</span>
        </div>
        <div
          className="relative grid grid-cols-2 rounded-full bg-[#f3f2ee] p-1"
          role="tablist"
          aria-label="Разделы сезона"
        >
          {[
            { id: 'calendar' as const, label: 'Календарь' },
            { id: 'table' as const, label: 'Таблица' },
          ].map((tab) => {
            const active = mobileTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setMobileTab(tab.id)}
                className={cn(
                  'relative z-10 h-[40px] cursor-pointer rounded-full text-[15px] font-bold transition-colors',
                  active ? 'text-[#fefefe]' : 'text-[#171613]'
                )}
              >
                {active && (
                  <motion.span
                    layoutId="mobile-season-tab"
                    transition={TACTILE_SPRING}
                    className="absolute inset-0 -z-10 rounded-full bg-[#181715]"
                  />
                )}
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Matches area */}
      <div className={cn('w-full bg-white', mobileTab !== 'calendar' && 'hidden md:block')}>
        <div className="mx-auto max-w-[1440px] px-4 pt-6 pb-10 sm:px-8 md:pt-[56px] md:pb-[60px] lg:px-14">
          <Reveal>
            <div className="mb-7 hidden md:flex items-center gap-5">
              <h2 className="font-display text-[48px] lg:text-[56px] leading-[1.1] tracking-[-0.012em] text-[#171613]">
                МАТЧИ
              </h2>
              <span className="flex-1 text-[15px] font-bold tracking-[-0.01em] text-[#5f5e59]">
                2026/27
              </span>
              <Link
                to="/tickets"
                className="group inline-flex h-[44px] items-center gap-3 rounded-full bg-[#f3f2ee] px-[18px] text-[16px] font-semibold tracking-[-0.01em] text-[#171613] transition-colors hover:bg-[#e5e2da]"
              >
                <span>Календарь</span>
                <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>

          <AnimatePresence mode="wait">
            <motion.div
              key="matches-grid"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, ease: URAL_EASE }}
              className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4"
            >
              {MATCHES.map((match) => {
                const isNext = Boolean(match.isNext);
                const isHome = match.canBuyTickets;

                const cardInner = (
                  <>
                    <div className="flex flex-col gap-1.5 pb-1.5">
                      <div className="flex h-[22px] items-center justify-between gap-2">
                        <span
                          className={cn(
                            'text-[12px] sm:text-[13px] font-bold tracking-[0.01em]',
                            isHome ? 'text-[#171613]' : 'text-[#5f5e59]'
                          )}
                        >
                          {match.tour} · {match.venue}
                        </span>
                        {isNext && (
                          <span className="inline-flex rounded-[4px] bg-[#eb6120] px-2 py-[3px] text-[11px] font-bold text-[#171613] whitespace-nowrap">
                            СЛЕДУЮЩИЙ
                          </span>
                        )}
                      </div>
                      <p className="font-display text-[23px] sm:text-[25px] leading-[1.15] tracking-[-0.01em] text-[#171613]">
                        {match.dateLabel}
                      </p>
                    </div>

                    <div className="flex flex-col gap-2">
                      <div className="flex min-h-[34px] items-center gap-3">
                        <img
                          src={match.homeLogo}
                          alt={match.homeTeam}
                          loading="lazy"
                          className="h-[30px] w-[30px] sm:h-[32px] sm:w-[32px] shrink-0 object-contain"
                        />
                        <span
                          className={cn(
                            'flex-1 truncate text-[17px] sm:text-[18px] tracking-[-0.016em] text-[#171613]',
                            match.homeTeam === 'Урал' ? 'font-bold' : 'font-semibold'
                          )}
                        >
                          {match.homeTeam}
                        </span>
                        <span
                          className={cn(
                            'w-[22px] text-right text-[20px] tabular-nums',
                            match.isPast
                              ? 'font-display text-[#171613]'
                              : 'font-medium text-[#5f5e59]'
                          )}
                        >
                          {match.homeScore}
                        </span>
                      </div>

                      <div className="flex min-h-[34px] items-center gap-3">
                        <img
                          src={match.awayLogo}
                          alt={match.awayTeam}
                          loading="lazy"
                          className="h-[30px] w-[30px] sm:h-[32px] sm:w-[32px] shrink-0 object-contain"
                        />
                        <span
                          className={cn(
                            'flex-1 truncate text-[17px] sm:text-[18px] tracking-[-0.016em] text-[#171613]',
                            match.awayTeam === 'Урал' ? 'font-bold' : 'font-semibold'
                          )}
                        >
                          {match.awayTeam}
                        </span>
                        <span
                          className={cn(
                            'w-[22px] text-right text-[20px] tabular-nums',
                            match.isPast
                              ? 'font-display text-[#171613]'
                              : 'font-medium text-[#5f5e59]'
                          )}
                        >
                          {match.awayScore}
                        </span>
                      </div>
                    </div>
                  </>
                );

                const baseClasses = cn(
                  'flex min-h-[188px] lg:h-[196px] flex-col justify-between rounded-[6px] p-[18px] transition-all duration-300',
                  isNext
                    ? 'bg-[#f3f2ee] border border-[#eb6120] border-t-[3px]'
                    : 'bg-white border border-[#d5d3cd] hover:border-[#171613]'
                );

                if (isHome) {
                  return (
                    <Link
                      key={match.id}
                      to={`/tickets?match=${match.id}`}
                      className={cn(
                        baseClasses,
                        'group cursor-pointer hover:-translate-y-0.5 hover:border-[#eb6120] hover:shadow-md'
                      )}
                    >
                      {cardInner}
                    </Link>
                  );
                }

                return (
                  <div key={match.id} className={baseClasses}>
                    {cardInner}
                  </div>
                );
              })}
            </motion.div>
          </AnimatePresence>

          {/* Season pass callout */}
          <Reveal delay={0.08}>
            <div className="mt-6 flex flex-col gap-5 rounded-[6px] bg-[#f3f2ee] p-5 sm:p-[22px] lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-col gap-1.5">
                <p className="text-[12px] sm:text-[13px] font-bold text-[#5f5e59]">
                  БЛИЖАЙШАЯ ДОМАШНЯЯ ИГРА
                </p>
                <p className="text-[19px] sm:text-[23px] font-bold leading-[1.2] text-[#171613]">
                  {NEXT_HOME_MATCH.dateShort} · «{NEXT_HOME_MATCH.homeTeam}» — «{NEXT_HOME_MATCH.awayTeam}»
                </p>
              </div>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between lg:justify-end lg:gap-5">
                <p className="text-[15px] sm:text-[16px] font-medium leading-[1.25] text-[#171613] sm:max-w-[230px]">
                  Абонемент на 7 домашних матчей
                </p>
                <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} transition={TACTILE_SPRING}>
                  <Link
                    to="/tickets?match=spartak-kostroma"
                    className="group inline-flex h-[54px] sm:h-[60px] w-full sm:w-auto items-center justify-center gap-6 rounded-full bg-[#eb6120] px-7 text-[16px] sm:text-[17px] font-bold tracking-[-0.015em] text-[#171613] transition-colors hover:bg-[#f26c2d] active:bg-[#d95518] whitespace-nowrap"
                  >
                    <span>Купить абонемент</span>
                    <ArrowUpRight className="h-[22px] w-[22px] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </motion.div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Standings area */}
      <div className={cn('w-full bg-[#f3f2ee]', mobileTab !== 'table' && 'hidden md:block')}>
        <div className="mx-auto max-w-[1440px] px-4 pt-6 pb-12 sm:px-8 md:pt-[56px] md:pb-[52px] lg:px-14">
          <Reveal>
            <div className="mb-7 hidden md:flex items-center justify-between gap-4">
              <h2 className="font-display text-[44px] lg:text-[54px] leading-[1.1] tracking-[-0.014em] text-[#171613]">
                ТУРНИРНАЯ ТАБЛИЦА
              </h2>
              <a
                href="https://fc-ural.ru/sezon/turnirnaya-tablitsa"
                target="_blank"
                rel="noreferrer"
                className="group inline-flex h-[44px] items-center gap-3 text-[16px] font-bold tracking-[-0.01em] text-[#171613] transition-colors hover:text-[#eb6120]"
              >
                <span>Лига PARI · 2026/27</span>
                <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </div>
          </Reveal>

          {/* Dark club KPI summary bar */}
          <Reveal>
            <div className="mb-7 flex flex-col gap-4 rounded-[6px] bg-[#181715] p-5 sm:p-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-col gap-1 lg:w-[270px]">
                <p className="text-[16px] sm:text-[20px] font-bold text-[#eb6120]">ФК «УРАЛ»</p>
                <p className="text-[14px] sm:text-[16px] font-medium text-[#b7b5af]">
                  После 21-го тура
                </p>
              </div>
              <div className="flex items-center gap-8 sm:gap-12">
                <div className="flex items-baseline gap-2.5 sm:gap-3">
                  <AnimatedNumber
                    value={2}
                    className="font-display text-[40px] sm:text-[49px] leading-none tracking-[-0.01em] text-[#fefefe]"
                  />
                  <span className="text-[16px] sm:text-[19px] font-medium text-[#b7b5af]">место</span>
                </div>
                <div className="flex items-baseline gap-2.5 sm:gap-3">
                  <AnimatedNumber
                    value={42}
                    className="font-display text-[40px] sm:text-[49px] leading-none tracking-[-0.01em] text-[#fefefe]"
                  />
                  <span className="text-[16px] sm:text-[19px] font-medium text-[#b7b5af]">очка</span>
                </div>
              </div>
              <div className="flex flex-col gap-0.5 lg:w-[380px]">
                <p className="text-[19px] sm:text-[24px] font-bold text-[#fefefe]">
                  На 1 очко выше «Торпедо»
                </p>
                <p className="text-[14px] sm:text-[16px] font-medium text-[#b7b5af]">
                  Следующий матч — в Москве
                </p>
              </div>
            </div>
          </Reveal>

          {/* Two-column table on desktop, stacked single column on mobile */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-10">
            <StandingsTableBlock rows={firstHalf} />
            <StandingsTableBlock rows={secondHalf} />
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-[13px] sm:text-[14px]">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              {[
                ['И', '— игры'],
                ['В', '— победы'],
                ['Н', '— ничьи'],
                ['П', '— поражения'],
              ].map(([k, v]) => (
                <span key={k} className="inline-flex items-center gap-1.5">
                  <strong className="font-bold text-[#171613]">{k}</strong>
                  <span className="font-medium text-[#5f5e59]">{v}</span>
                </span>
              ))}
            </div>
            <span className="font-semibold text-[#5f5e59]">После 21-го тура</span>
          </div>
        </div>
      </div>
    </section>
  );
}
