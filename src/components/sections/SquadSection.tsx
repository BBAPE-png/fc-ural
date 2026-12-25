import { Reveal } from '@/components/motion/Reveal';
import { useAppState } from '@/context/AppStateContext';
import { PLAYERS } from '@/data/players';
import { SQUAD_CARD_TRANSITION, SQUAD_COLOR_TRANSITION, TACTILE_SPRING } from '@/lib/motion';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { useCallback, useEffect, useRef, useState } from 'react';

export function SquadSection() {
  const { openPlayer } = useAppState();
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  // Mouse drag-to-scroll state
  const dragState = useRef({ active: false, startX: 0, startScroll: 0, moved: false });
  // Smooth vertical-wheel → horizontal scroll animation state
  const wheelTargetRef = useRef<number | null>(null);
  const wheelRafRef = useRef<number | null>(null);

  const cancelWheelAnim = useCallback(() => {
    if (wheelRafRef.current !== null) {
      cancelAnimationFrame(wheelRafRef.current);
      wheelRafRef.current = null;
    }
    wheelTargetRef.current = null;
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    const syncScrollState = () => {
      const max = el.scrollWidth - el.clientWidth;
      setScrollProgress(max > 0 ? Math.min(1, Math.max(0, el.scrollLeft / max)) : 0);
      setCanScrollLeft(el.scrollLeft > 4);
      setCanScrollRight(max > 1 && el.scrollLeft < max - 4);

      if (window.innerWidth < 768) {
        setHoveredIndex(null);
        const trackRect = el.getBoundingClientRect();
        const centerX = trackRect.left + trackRect.width / 2;
        const cards = el.children;
        let closestIdx = 0;
        let closestDist = Infinity;
        for (let i = 0; i < cards.length; i++) {
          const rect = cards[i].getBoundingClientRect();
          const dist = Math.abs(rect.left + rect.width / 2 - centerX);
          if (dist < closestDist) {
            closestDist = dist;
            closestIdx = i;
          }
        }
        setActiveIndex((prev) => (prev === closestIdx ? prev : closestIdx));
      }
    };

    const runWheelAnim = () => {
      const target = wheelTargetRef.current;
      if (target === null) {
        wheelRafRef.current = null;
        return;
      }

      const diff = target - el.scrollLeft;
      if (Math.abs(diff) <= 1) {
        el.scrollLeft = target;
        wheelTargetRef.current = null;
        wheelRafRef.current = null;
        return;
      }

      const prev = el.scrollLeft;
      const step = Math.sign(diff) * Math.max(1, Math.abs(diff) * 0.18);
      el.scrollLeft = prev + step;
      if (Math.abs(el.scrollLeft - prev) < 0.01) {
        el.scrollLeft = target;
        wheelTargetRef.current = null;
        wheelRafRef.current = null;
        return;
      }

      wheelRafRef.current = requestAnimationFrame(runWheelAnim);
    };

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.metaKey) return;
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;

      const maxScroll = el.scrollWidth - el.clientWidth;
      if (maxScroll <= 1) return;

      let delta = e.deltaY;
      if (e.deltaMode === 1) delta *= 32;
      else if (e.deltaMode === 2) delta *= el.clientHeight;
      if (delta === 0) return;

      const currentBase = wheelTargetRef.current ?? el.scrollLeft;
      const goingRight = delta > 0;
      const atEnd = el.scrollLeft >= maxScroll - 4 && currentBase >= maxScroll - 4;
      const atStart = el.scrollLeft <= 4 && currentBase <= 4;

      // Hand vertical scrolling back to Lenis/page cleanly at either end
      if ((goingRight && atEnd) || (!goingRight && atStart)) return;

      e.preventDefault();
      e.stopPropagation();

      const nextTarget = Math.min(maxScroll, Math.max(0, currentBase + delta * 1.15));

      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        cancelWheelAnim();
        el.scrollLeft = nextTarget;
        return;
      }

      wheelTargetRef.current = nextTarget;
      if (wheelRafRef.current === null) {
        wheelRafRef.current = requestAnimationFrame(runWheelAnim);
      }
    };

    el.addEventListener('scroll', syncScrollState, { passive: true });
    el.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('resize', syncScrollState);
    syncScrollState();

    return () => {
      el.removeEventListener('scroll', syncScrollState);
      el.removeEventListener('wheel', onWheel);
      window.removeEventListener('resize', syncScrollState);
      cancelWheelAnim();
    };
  }, [cancelWheelAnim]);

  const scrollByStep = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    cancelWheelAnim();

    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    const firstCard = el.querySelector<HTMLElement>('button');
    const cardStep = firstCard ? firstCard.getBoundingClientRect().width + 18 : 396;
    const cardsPerStep = el.clientWidth >= 1024 ? 2 : 1;

    const rawTarget = el.scrollLeft + direction * cardStep * cardsPerStep;
    let target = Math.min(maxScroll, Math.max(0, rawTarget));
    if (target < 48) target = 0;
    else if (maxScroll - target < 48) target = maxScroll;

    el.scrollTo({ left: target, behavior: 'smooth' });
  };

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    if (maxScroll <= 1) return;

    cancelWheelAnim();
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    el.scrollTo({ left: ratio * maxScroll, behavior: 'smooth' });
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || !trackRef.current) return;
    cancelWheelAnim();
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
                disabled={!canScrollLeft}
                aria-label="Предыдущие игроки"
                whileTap={canScrollLeft ? { scale: 0.88 } : undefined}
                transition={TACTILE_SPRING}
                onClick={() => scrollByStep(-1)}
                className="inline-flex h-[48px] cursor-pointer items-center gap-1.5 rounded-full bg-[#2b2a29] px-3.5 text-[14px] sm:text-[15px] font-semibold text-[#f5f5f2] transition-colors hover:bg-[#3b3938] disabled:cursor-default disabled:opacity-35 disabled:hover:bg-[#2b2a29]"
              >
                <ArrowLeft className="h-[18px] w-[18px]" />
                <span>Назад</span>
              </motion.button>

              <motion.button
                type="button"
                disabled={!canScrollRight}
                aria-label="Следующие игроки"
                whileTap={canScrollRight ? { scale: 0.88 } : undefined}
                transition={TACTILE_SPRING}
                onClick={() => scrollByStep(1)}
                className="inline-flex h-[48px] cursor-pointer items-center gap-1.5 rounded-full bg-[#2b2a29] px-3.5 text-[14px] sm:text-[15px] font-semibold text-[#f5f5f2] transition-colors hover:bg-[#3b3938] disabled:cursor-default disabled:opacity-35 disabled:hover:bg-[#2b2a29]"
              >
                <span>Вперёд</span>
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
          className="no-scrollbar flex gap-[18px] overflow-x-auto px-4 pb-2 sm:px-8 lg:px-14 max-md:snap-x max-md:snap-proximity cursor-grab active:cursor-grabbing"
          style={{ WebkitOverflowScrolling: 'touch' }}
        >
          {PLAYERS.map((player, idx) => {
            const isActive = currentHighlighted === idx;

            return (
              <button
                key={player.id}
                type="button"
                onPointerEnter={(e) => {
                  if (e.pointerType === 'mouse') setHoveredIndex(idx);
                }}
                onPointerLeave={(e) => {
                  if (e.pointerType === 'mouse') setHoveredIndex(null);
                }}
                onFocus={() => {
                  setHoveredIndex(idx);
                  setActiveIndex(idx);
                }}
                onBlur={() => setHoveredIndex(null)}
                onClick={() => {
                  if (dragState.current.moved) {
                    dragState.current.moved = false;
                    return;
                  }
                  setActiveIndex(idx);
                  openPlayer(idx);
                }}
                className="flex w-[290px] sm:w-[340px] lg:w-[378px] shrink-0 max-md:snap-center cursor-pointer flex-col items-start gap-[18px] text-left outline-none group"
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

        {/* Scroll progress track (clickable) */}
        <div className="mt-5 px-4 sm:px-8 lg:px-14">
          <div
            role="progressbar"
            aria-label="Прогресс прокрутки состава"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(scrollProgress * 100)}
            onClick={handleProgressClick}
            className="cursor-pointer py-3"
          >
            <div className="h-[2px] w-full bg-[#403f3b] overflow-hidden">
              <motion.div
                className="h-full origin-left bg-[#eb6120]"
                style={{ scaleX: Math.max(0.08, scrollProgress) }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
