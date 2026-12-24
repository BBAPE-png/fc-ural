import { SPRING_TICKET_MATCHES, type MatchItem } from '@/data/matches';
import { TACTILE_SPRING, URAL_EASE } from '@/lib/motion';
import { cn } from '@/lib/utils';
import { motion } from 'motion/react';
import { useState } from 'react';

type Filter = 'all' | 'home' | 'away';

export function MatchStep({ onSelectMatch }: { onSelectMatch: (match: MatchItem) => void }) {
  const [filter, setFilter] = useState<Filter>('all');

  const filtered = SPRING_TICKET_MATCHES.filter((m) => {
    if (filter === 'home') return m.venue === 'ДОМА';
    if (filter === 'away') return m.venue === 'ВЫЕЗД';
    return true;
  });

  const tabs: { id: Filter; label: string }[] = [
    { id: 'all', label: 'Все матчи' },
    { id: 'home', label: 'Домашние' },
    { id: 'away', label: 'Выездные' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.3, ease: URAL_EASE }}
    >
      <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-[38px] sm:text-[50px] leading-[1.06] text-[#171613]">
            МАТЧИ
          </h1>
          <p className="mt-2 text-[16px] sm:text-[17px] font-medium text-[#60605a]">
            Лига PARI · Весна 2027
          </p>
        </div>
        <span className="text-[14px] sm:text-[15px] font-bold tracking-[0.02em] text-[#60605a]">
          МАРТ 2027
        </span>
      </div>

      {/* Filter pills with shared layoutId */}
      <div className="mb-5 flex flex-wrap gap-2" role="tablist" aria-label="Фильтр матчей">
        {tabs.map((tab) => {
          const active = filter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(tab.id)}
              className={cn(
                'relative z-10 h-[38px] cursor-pointer rounded-full border px-5 text-[14px] font-bold transition-colors',
                active
                  ? 'border-[#171613] text-white'
                  : 'border-[#d9d7d0] bg-white text-[#171613] hover:border-[#171613]'
              )}
            >
              {active && (
                <motion.span
                  layoutId="ticket-match-filter"
                  transition={TACTILE_SPRING}
                  className="absolute inset-0 -z-10 rounded-full bg-[#171613]"
                />
              )}
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Match rows */}
      <div className="flex flex-col gap-2.5">
        {filtered.map((match) => {
          const isHome = Boolean(match.canBuyTickets);
          return (
            <motion.div
              key={match.id}
              layout
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, ease: URAL_EASE }}
              className={cn(
                'relative flex flex-col gap-4 overflow-hidden px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:min-h-[88px]',
                isHome ? 'bg-[#fae8da]' : 'bg-[#f3f2ee]'
              )}
            >
              {isHome && <span aria-hidden className="absolute inset-y-0 left-0 w-[5px] bg-[#eb6120]" />}

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-8">
                <div className="min-w-[130px]">
                  <p className="text-[19px] sm:text-[21px] font-bold text-[#171613]">
                    {match.dateShort}
                  </p>
                  <p className="text-[13px] font-medium text-[#60605a]">{match.tour.toLowerCase()}</p>
                </div>

                <span
                  className={cn(
                    'inline-flex w-fit items-center justify-center rounded-full px-4 py-1 text-[12px] font-bold',
                    isHome ? 'bg-[#eb6120]/15 text-[#171613]' : 'bg-black/5 text-[#60605a]'
                  )}
                >
                  {isHome ? 'ДОМА' : 'В ГОСТЯХ'}
                </span>

                <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                  <div className="flex items-center gap-2.5">
                    <img
                      src={match.homeLogo}
                      alt={match.homeTeam}
                      className="h-9 w-9 object-contain"
                    />
                    <span className="text-[16px] sm:text-[17px] font-bold text-[#171613]">
                      {match.homeTeam}
                    </span>
                  </div>
                  <span className="text-[19px] font-bold text-[#60605a]">—</span>
                  <div className="flex items-center gap-2.5">
                    <img
                      src={match.awayLogo}
                      alt={match.awayTeam}
                      className="h-9 w-9 object-contain"
                    />
                    <span className="text-[16px] sm:text-[17px] font-bold text-[#171613]">
                      {match.awayTeam}
                    </span>
                  </div>
                </div>
              </div>

              <div className="sm:shrink-0">
                {isHome ? (
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.96 }}
                    transition={TACTILE_SPRING}
                    onClick={() => onSelectMatch(match)}
                    className="inline-flex h-[48px] w-full sm:w-[192px] cursor-pointer items-center justify-center rounded-full bg-[#eb6120] px-6 text-[16px] font-bold text-[#171613] transition-colors hover:bg-[#f26c2d] active:bg-[#d95518]"
                  >
                    Выбрать места
                  </motion.button>
                ) : (
                  <span className="inline-flex text-[15px] font-medium text-[#60605a]">
                    Выездной матч
                  </span>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="mt-6 space-y-2 text-[14px] text-[#60605a]">
        <p className="font-medium">
          ДЕМО-СЦЕНАРИЙ · Даты по календарю клуба, продажа на матч не подтверждена.
        </p>
        <p className="font-bold">
          ДЕМО · В этом прототипе можно пройти один маршрут: домашний матч → сектор C102 → место 12.
        </p>
      </div>
    </motion.div>
  );
}
