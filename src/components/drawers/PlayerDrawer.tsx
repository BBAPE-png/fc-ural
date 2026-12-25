import { Drawer } from '@/components/ui/Drawer';
import { useAppState } from '@/context/AppStateContext';
import { PLAYERS } from '@/data/players';
import { TACTILE_SPRING, URAL_EASE } from '@/lib/motion';
import { cn } from '@/lib/utils';
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect } from 'react';

function getLastNameSizeClass(lastName: string): string {
  if (lastName.length >= 10) return 'text-[clamp(30px,8vw,44px)]';
  if (lastName.length === 9) return 'text-[clamp(34px,8.8vw,50px)]';
  if (lastName.length === 8 || lastName === 'СЕЛИХОВ') return 'text-[clamp(38px,9.5vw,56px)]';
  if (lastName.length === 7) return 'text-[clamp(42px,10.5vw,62px)]';
  return 'text-[clamp(44px,11vw,66px)]';
}

export function PlayerDrawer() {
  const { activeDrawer, closeDrawer, setPlayerIndex } = useAppState();
  const isOpen = activeDrawer?.type === 'player';
  const index = activeDrawer?.type === 'player' ? activeDrawer.playerIndex : 0;

  const player = PLAYERS[index] ?? PLAYERS[0];
  const prevIndex = (index - 1 + PLAYERS.length) % PLAYERS.length;
  const nextIndex = (index + 1) % PLAYERS.length;
  const prevPlayer = PLAYERS[prevIndex];
  const nextPlayer = PLAYERS[nextIndex];

  // Keyboard arrow navigation between players
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') setPlayerIndex(prevIndex);
      if (e.key === 'ArrowRight') setPlayerIndex(nextIndex);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, prevIndex, nextIndex, setPlayerIndex]);

  return (
    <Drawer
      open={isOpen}
      onClose={closeDrawer}
      ariaLabel={`Профиль игрока: ${player.fullName}`}
      maxWidthClass="max-w-[800px]"
      theme="dark"
    >
      {/* Top header */}
      <div className="flex h-[76px] shrink-0 items-center justify-between px-5 sm:px-10 pt-2">
        <div className="flex items-center gap-3">
          <span className="h-[22px] w-[6px] bg-[#eb6120]" />
          <span className="text-[17px] font-semibold text-[#f3f2ee]">Основной состав</span>
        </div>
        <button
          type="button"
          onClick={closeDrawer}
          aria-label="Закрыть профиль"
          className="flex h-[44px] w-[44px] cursor-pointer items-center justify-center rounded-full bg-[#262522] text-[#f3f2ee] transition-colors hover:bg-[#3b3938]"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Animated player body */}
      <div className="flex flex-1 flex-col justify-between px-5 sm:px-10 pt-4 pb-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={player.id}
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -18 }}
            transition={{ duration: 0.28, ease: URAL_EASE }}
          >
            {/* Portrait + identity */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-[318px_minmax(0,1fr)] sm:gap-8">
              <div className="relative h-[320px] sm:h-[348px] w-full overflow-hidden bg-[#eb6120]">
                <span
                  aria-hidden
                  className="pointer-events-none absolute top-[-26px] left-[13px] font-display text-[190px] sm:text-[212px] leading-[1.08] tracking-[-0.005em] text-[#171613] select-none"
                >
                  {player.number}
                </span>
                <img
                  src={player.image}
                  alt={player.fullName}
                  className="pointer-events-none absolute right-[-19px] bottom-[-118px] w-[290px] sm:w-[313px] aspect-[313/417] object-contain"
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#181715]/0 via-[#181715]/0 via-75% to-[#181715]/28"
                />
              </div>

              <div className="flex min-w-0 flex-col justify-between gap-6">
                <div className="flex flex-col gap-1.5">
                  <p
                    className={cn(
                      'font-medium leading-[1.2] text-[#f3f2ee]',
                      player.firstName.length > 16
                        ? 'text-[19px] sm:text-[22px] text-balance'
                        : 'text-[22px] sm:text-[27px]'
                    )}
                  >
                    {player.firstName}
                  </p>
                  <h2
                    className={cn(
                      'font-display leading-[1.06] tracking-[-0.01em] text-[#f3f2ee] whitespace-nowrap',
                      getLastNameSizeClass(player.lastName)
                    )}
                  >
                    {player.lastName}
                  </h2>
                  <p className="mt-1 text-[17px] font-bold text-[#eb6120] tabular-nums">
                    № {player.number} &nbsp;·&nbsp; {player.position}
                  </p>
                </div>

                {/* Bio grid */}
                <div className="grid grid-cols-2 gap-x-4 gap-y-5">
                  <div>
                    <p className="text-[11px] font-medium text-[#b7b4ae]">Страна</p>
                    <p className="mt-1 text-[15px] font-semibold text-[#f3f2ee]">{player.country}</p>
                  </div>
                  <div>
                    <p className="text-[11px] font-medium text-[#b7b4ae]">Дата рождения</p>
                    <p className="mt-1 text-[15px] font-semibold text-[#f3f2ee] tabular-nums">
                      {player.birthDate}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] font-medium text-[#b7b4ae]">Рост</p>
                    <p className="mt-1 text-[15px] font-semibold text-[#f3f2ee] tabular-nums">
                      {player.height}
                    </p>
                  </div>
                  {player.weight && (
                    <div>
                      <p className="text-[11px] font-medium text-[#b7b4ae]">Вес</p>
                      <p className="mt-1 text-[15px] font-semibold text-[#f3f2ee] tabular-nums">
                        {player.weight}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Season stats */}
            <div className="mt-10 sm:mt-12">
              <div className="mb-4 flex items-baseline justify-between gap-4">
                <h3 className="text-[22px] sm:text-[26px] font-semibold text-[#f3f2ee]">
                  Первая лига
                </h3>
                <span className="text-[14px] sm:text-[15px] font-medium text-[#b7b4ae]">
                  Сезон 2026/27
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {player.stats.map((st) => (
                  <div
                    key={st.label}
                    className="flex h-[96px] sm:h-[100px] flex-col justify-center bg-[#262522] px-3 sm:px-5"
                  >
                    <span className="font-display text-[clamp(22px,6.2vw,30px)] sm:text-[39px] leading-tight tracking-[-0.02em] text-[#f3f2ee] tabular-nums whitespace-nowrap">
                      {st.value}
                    </span>
                    <span className="mt-0.5 text-[12px] sm:text-[14px] font-medium text-[#b7b4ae] whitespace-nowrap">
                      {st.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <a
              href={player.url}
              target="_blank"
              rel="noreferrer"
              className="group mt-5 inline-flex h-[44px] items-center gap-2 text-[16px] font-semibold text-[#f3f2ee] transition-colors hover:text-[#eb6120]"
            >
              <span>Полная статистика</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </motion.div>
        </AnimatePresence>

        {/* Bottom prev / next player switch */}
        <div className="mt-8 grid grid-cols-2 gap-3 pt-4 border-t border-[#2b2a29]">
          <motion.button
            type="button"
            whileTap={{ scale: 0.96 }}
            transition={TACTILE_SPRING}
            onClick={() => setPlayerIndex(prevIndex)}
            className="flex h-[52px] cursor-pointer items-center justify-center gap-2 bg-[#262522] px-3 text-[15px] sm:text-[18px] font-semibold text-[#f3f2ee] transition-colors hover:bg-[#3b3938]"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" />
            <span className="truncate">{prevPlayer.shortName}</span>
          </motion.button>
          <motion.button
            type="button"
            whileTap={{ scale: 0.96 }}
            transition={TACTILE_SPRING}
            onClick={() => setPlayerIndex(nextIndex)}
            className="flex h-[52px] cursor-pointer items-center justify-center gap-2 bg-[#f3f2ee] px-3 text-[15px] sm:text-[18px] font-semibold text-[#181715] transition-colors hover:bg-[#eb6120]"
          >
            <span className="truncate">{nextPlayer.shortName}</span>
            <ArrowRight className="h-4 w-4 shrink-0" />
          </motion.button>
        </div>
      </div>
    </Drawer>
  );
}
