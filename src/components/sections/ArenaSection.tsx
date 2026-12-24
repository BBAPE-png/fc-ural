import { Reveal } from '@/components/motion/Reveal';
import { useAppState } from '@/context/AppStateContext';
import { asset } from '@/lib/utils';
import { TACTILE_SPRING } from '@/lib/motion';
import { ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

const ARENA_PHOTO = asset('assets/arena-ekaterinburg.jpg');

export function ArenaSection() {
  const { openArena } = useAppState();
  const ref = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const photoY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);

  return (
    <section
      ref={ref}
      className="relative w-full overflow-hidden bg-[#181715] min-h-[420px] sm:min-h-[500px] lg:h-[566px] flex items-end"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          style={prefersReduced ? undefined : { y: photoY }}
          className="absolute inset-0 -top-[10%] h-[120%] w-full"
        >
          <img
            src={ARENA_PHOTO}
            alt="Екатеринбург Арена"
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </motion.div>
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'linear-gradient(180deg, rgba(24, 23, 21, 0.08) 0%, rgba(24, 23, 21, 0) 38%, rgba(24, 23, 21, 0.58) 74%, rgba(24, 23, 21, 0.94) 100%)',
          }}
        />
      </div>

      <Reveal className="relative z-10 mx-auto w-full max-w-[1440px] px-4 py-10 sm:px-8 sm:py-12 lg:px-14 lg:pb-[50px]">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-2">
            <p className="text-[13px] sm:text-[15px] font-semibold tracking-[0.07em] text-white">
              ДОМАШНИЙ СТАДИОН
            </p>
            <h2 className="font-display text-[36px] sm:text-[50px] lg:text-[64px] leading-[1.08] tracking-[-0.012em] text-[#fefefe]">
              ЕКАТЕРИНБУРГ АРЕНА
            </h2>
            <p className="text-[15px] sm:text-[18px] font-medium leading-[1.3] tracking-[-0.015em] text-[#fefefe]/95">
              Екатеринбург, ул. Репина, 5 · Остановка «Центральный стадион»
            </p>
          </div>

          <motion.button
            type="button"
            onClick={openArena}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            transition={TACTILE_SPRING}
            className="group inline-flex h-[52px] sm:h-[56px] w-full md:w-auto cursor-pointer items-center justify-between md:justify-center gap-7 rounded-full bg-white px-6 text-[16px] sm:text-[17px] font-bold tracking-[-0.015em] text-[#171613] transition-colors hover:bg-[#eb6120] whitespace-nowrap"
          >
            <span>Как добраться</span>
            <ArrowUpRight className="h-[22px] w-[22px] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </motion.button>
        </div>
      </Reveal>
    </section>
  );
}
