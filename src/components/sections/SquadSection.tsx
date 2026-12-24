import { Reveal } from '@/components/motion/Reveal';
import { useAppState } from '@/context/AppStateContext';
import { PLAYERS } from '@/data/players';
import { SQUAD_CARD_TRANSITION, SQUAD_COLOR_TRANSITION, TACTILE_SPRING } from '@/lib/motion';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';

export function SquadSection() {
  const { openPlayer } = useAppState();
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Mouse drag-to-scroll state
  const dragState = useRef({ active: false, startX: 0, startScroll: 0, moved: false });

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const onScroll = () => {
      const max = el.scrollWidth - el.clientWidth;
      setScrollProgress(max > 0 ? Math.min(1, Math.max(0, el.scrollLeft / max)) : 0);
    };
    el.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => el.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToStart = () => {
    trackRef.current?.scrollTo({ left: 0, behavior: 'smooth' });
    setActiveIndex(0);
  };

  const scrollToEnd = () => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollTo({ left: el.scrollWidth, behavior: 'smooth' });
    setActiveIndex(PLAYERS.length - 1);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || !trackRef.current) return;
    dragState.current = {
      active: true,
      startX: e.clientX,
      startScroll: trackRef.current.scrollLeft,
      moved: false,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragState.current.active || !trackRef.current) return;
    const dx = e.clientX - dragState.current.startX;
    if (Math.abs(dx) > 6) dragState.current.moved = true;
    if (dragState.current.moved) {
      trackRef.current.scrollLeft = dragState.current.startScroll - dx;
    }
  };

  const handlePointerUp = () => {
    dragState.current.active = false;
  };

  const currentHighlighted = hoveredIndex ?? activeIndex;

  return (
    <section
      id="squad"
      data-theme="dark"
      className="dark-surface w-full scroll-mt-16 overflow-x-clip bg-[#181715] pt-14 pb-16 sm:pt-[68px] sm:pb-[76px]"
    >
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <div className="mb-8 sm:mb-9 flex flex-col gap-4 px-4 sm:flex-row sm:items-center sm:px-8 lg:px-14">
            <h2 className="flex-1 font-display text-[36px] sm:text-[48px] lg:text-[59px] leading-[1.1] tracking-[-0.012em] text-[#fefefe]">
              КОМАНДА
            </h2>

            <div className="flex flex-wrap items-center gap-2.5">
              <motion.button
                type="button"
                whileTap={{ scale: 0.88 }}
                transition={TACTILE_SPRING}
                onClick={scrollToStart}
                className="inline-flex h-[48px] cursor-pointer items-center gap-1.5 rounded-full bg-[#2b2a29] px-3.5 text-[14px] sm:text-[15px] font-semibold text-[#f5f5f2] transition-colors hover:bg-[#3b3938]"
              >
                <ArrowLeft className="h-[18px] w-[18px]" />
                <span>В начало</span>
              </motion.button>

              <motion.button
                type="button"
                whileTap={{ scale: 0.88 }}
                transition={TACTILE_SPRING}
                onClick={scrollToEnd}
                className="inline-flex h-[48px] cursor-pointer items-center gap-1.5 rounded-full bg-[#2b2a29] px-3.5 text-[14px] sm:text-[15px] font-semibold text-[#f5f5f2] transition-colors hover:bg-[#3b3938]"
              >
                <span>В конец</span>
                <ArrowRight className="h-[18px] w-[18px]" />
              </motion.button>

              <motion.a
                whileTap={{ scale: 0.94 }}
                transition={TACTILE_SPRING}
                href="https://fc-ural.ru/glavnaya-komanda/igroki"
                target="_blank"
                rel="noreferrer"
                className="group inline-flex h-[48px] items-center gap-3 rounded-full bg-[#eb6120] px-5 text-[15px] sm:text-[16px] font-semibold tracking-[-0.01em] text-[#191816] transition-colors hover:bg-[#f26c2d]"
              >
                <span>Весь состав</span>
                <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </motion.a>
            </div>
          </div>
        </Reveal>

        {/* Horizontal squad track with Figma Motion V2 choreography (node 196:32) */}
        <div
          ref={trackRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
          className="no-scrollbar flex gap-[18px] overflow-x-auto px-4 pb-2 sm:px-8 lg:px-14 snap-x snap-mandatory cursor-grab active:cursor-grabbing"
          style={{ WebkitOverflowScrolling: 'touch' }}
        >
          {PLAYERS.map((player, idx) => {
            const isActive = currentHighlighted === idx;

            return (
              <button
                key={player.id}
                type="button"
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() => setHoveredIndex(null)}
                onFocus={() => {
                  setHoveredIndex(idx);
                  setActiveIndex(idx);
                }}
                onBlur={() => setHoveredIndex(null)}
                onClick={() => {
                  if (dragState.current.moved) return;
                  setActiveIndex(idx);
                  openPlayer(idx);
                }}
                className="flex w-[290px] sm:w-[340px] lg:w-[378px] shrink-0 snap-start cursor-pointer flex-col items-start gap-[18px] text-left outline-none group"
              >
                {/* Portrait frame — animated color, number y/color, portrait scale/y */}
                <motion.div
                  animate={{
                    backgroundColor: isActive ? '#eb6120' : '#2b2a29',
                  }}
                  transition={SQUAD_COLOR_TRANSITION}
                  className="relative h-[320px] sm:h-[372px] lg:h-[414px] w-full overflow-hidden"
                >
                  <motion.span
                    aria-hidden
                    animate={{
                      y: isActive ? -6 : 0,
                      color: isActive ? '#171613' : '#eb6120',
                    }}
                    transition={{
                      y: SQUAD_CARD_TRANSITION,
                      color: SQUAD_COLOR_TRANSITION,
                    }}
                    className="pointer-events-none absolute top-[-22px] sm:top-[-26px] lg:top-[-31px] left-[12px] sm:left-[16px] font-display text-[190px] sm:text-[224px] lg:text-[253px] leading-[1.08] tracking-[-0.005em] select-none"
                  >
                    {player.number}
                  </motion.span>

                  <motion.div
                    animate={{
                      scale: isActive ? 1.045 : 1,
                      y: isActive ? -8 : 0,
                    }}
                    transition={SQUAD_CARD_TRANSITION}
                    className="pointer-events-none absolute right-[-16px] bottom-[-108px] sm:right-[-20px] sm:bottom-[-126px] lg:right-[-23px] lg:bottom-[-148px] w-[285px] sm:w-[335px] lg:w-[372px]"
                    style={{ transformOrigin: '50% 50%' }}
                  >
                    <img
                      src={player.image}
                      alt={player.fullName}
                      loading="lazy"
                      draggable={false}
                      className="block w-full aspect-[372/496] object-contain"
                    />
                  </motion.div>

                  {/* Bottom gradient edge */}
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#181715]/0 via-[#181715]/0 via-75% to-[#181715]/30"
                  />
                </motion.div>

                {/* Caption */}
                <div className="flex w-full flex-col gap-1.5">
                  <div className="flex w-full items-center justify-between gap-2">
                    <span className="truncate text-[21px] sm:text-[25px] font-bold leading-[1.2] tracking-[-0.026em] text-[#fefefe]">
                      {player.fullName}
                    </span>
                    <motion.span
                      animate={{
                        x: isActive ? 3 : 0,
                        y: isActive ? -3 : 0,
                        color: isActive ? '#eb6120' : '#fefefe',
                      }}
                      transition={{
                        x: SQUAD_CARD_TRANSITION,
                        y: SQUAD_CARD_TRANSITION,
                        color: SQUAD_COLOR_TRANSITION,
                      }}
                      className="shrink-0"
                    >
                      <ArrowUpRight className="h-[22px] w-[22px]" strokeWidth={2.2} />
                    </motion.span>
                  </div>
                  <div className="flex items-center gap-2.5 text-[15px] sm:text-[16px]">
                    <span className="font-bold text-[#eb6120] tabular-nums">№ {player.number}</span>
                    <span className="font-medium tracking-[-0.01em] text-[#b7b5af]">
                      {player.position}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Scroll progress track */}
        <div className="mt-8 px-4 sm:px-8 lg:px-14">
          <div className="h-[2px] w-full bg-[#403f3b] overflow-hidden">
            <motion.div
              className="h-full origin-left bg-[#eb6120]"
              style={{ scaleX: Math.max(0.08, scrollProgress) }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
