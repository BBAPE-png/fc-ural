import { Header } from '@/components/layout/Header';
import { asset } from '@/lib/utils';
import { TACTILE_SPRING, URAL_EASE } from '@/lib/motion';
import { ArrowUpRight } from 'lucide-react';
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import { useRef } from 'react';
import { Link } from 'react-router';

const HERO_STADIUM_BG = asset('assets/hero-stands.jpg');
const HERO_ITALO = asset('assets/63ec0cfcfa965d08.webp');
const HERO_KHARIN = asset('assets/ae3cfed92ae459f8.webp');
const HERO_BEGIC = asset('assets/ab91071d018a7c8b.webp');

export function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  // Layered scroll parallax speeds: backdrop < wordmark < flank players < center player
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const wordY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const flankY = useTransform(scrollYProgress, [0, 1], ['0%', '10%']);
  const centerY = useTransform(scrollYProgress, [0, 1], ['0%', '4%']);

  // Subtle pointer depth on desktop (max ±6px)
  const rawPointerX = useMotionValue(0);
  const rawPointerY = useMotionValue(0);
  const px = useSpring(rawPointerX, { stiffness: 120, damping: 24 });
  const py = useSpring(rawPointerY, { stiffness: 120, damping: 24 });

  const wordPointerX = useTransform(px, [-1, 1], [-5, 5]);
  const flankPointerX = useTransform(px, [-1, 1], [4, -4]);
  const centerPointerX = useTransform(px, [-1, 1], [8, -8]);
  const centerPointerY = useTransform(py, [-1, 1], [4, -4]);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (prefersReduced || e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    rawPointerX.set(((e.clientX - rect.left) / rect.width) * 2 - 1);
    rawPointerY.set(((e.clientY - rect.top) / rect.height) * 2 - 1);
  };

  const handlePointerLeave = () => {
    rawPointerX.set(0);
    rawPointerY.set(0);
  };

  return (
    <section
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative w-full overflow-hidden bg-[#eb6120]"
    >
      <div className="relative mx-auto flex min-h-[590px] sm:min-h-[650px] lg:h-[710px] max-w-[1440px] flex-col justify-between px-4 pt-3 pb-7 sm:px-8 sm:pt-4 sm:pb-9 lg:px-14 lg:pb-10">
        {/* Background stands photo (full-bleed via negative viewport expansion trick) */}
        <div
          aria-hidden
          className="pointer-events-none absolute top-0 bottom-0 left-1/2 w-[100vw] -translate-x-1/2 overflow-hidden"
        >
          <motion.div
            style={prefersReduced ? undefined : { y: bgY }}
            className="absolute inset-0 -top-[8%] h-[116%] mix-blend-multiply opacity-76"
          >
            <img
              src={HERO_STADIUM_BG}
              alt=""
              fetchPriority="high"
              className="h-full w-full object-cover grayscale"
            />
          </motion.div>
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                'linear-gradient(180deg, rgb(235, 97, 32) 0%, rgb(235, 97, 32) 24%, rgba(235, 97, 32, 0.73) 50%, rgba(235, 97, 32, 0.06) 80%, rgba(235, 97, 32, 0) 100%)',
            }}
          />
        </div>

        {/* Giant display wordmark behind players */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-[92px] sm:top-[52px] lg:top-[15px] z-[2] flex justify-center overflow-hidden select-none"
        >
          <motion.div
            style={prefersReduced ? undefined : { y: wordY, x: wordPointerX }}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: URAL_EASE }}
          >
            <p className="font-display text-[clamp(112px,29.5vw,441px)] leading-[1.08] tracking-[-0.005em] text-[#fefefe] whitespace-nowrap">
              УР<span className="tracking-[0.023em]">А</span>Л
            </p>
          </motion.div>
        </div>

        {/* Cutout players — centering translate lives on static wrapper div, Motion animates inner div */}
        {/* Left: Italo */}
        <div className="pointer-events-none absolute bottom-[36px] sm:bottom-[-56px] lg:bottom-[-76px] left-[calc(50%-116px)] sm:left-[calc(50%-175px)] lg:left-[calc(50%-232px)] z-[4] w-[225px] sm:w-[295px] lg:w-[389px] -translate-x-1/2">
          <motion.div
            style={prefersReduced ? undefined : { y: flankY, x: flankPointerX }}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.14, ease: URAL_EASE }}
          >
            <img
              src={HERO_ITALO}
              alt="Итало"
              className="block w-full aspect-[389/518.575] object-contain"
            />
          </motion.div>
        </div>

        {/* Right: Kharin */}
        <div className="pointer-events-none absolute bottom-[38px] sm:bottom-[-54px] lg:bottom-[-75px] left-[calc(50%+116px)] sm:left-[calc(50%+175px)] lg:left-[calc(50%+231px)] z-[4] w-[230px] sm:w-[302px] lg:w-[398px] -translate-x-1/2">
          <motion.div
            style={prefersReduced ? undefined : { y: flankY, x: flankPointerX }}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.18, ease: URAL_EASE }}
          >
            <img
              src={HERO_KHARIN}
              alt="Евгений Харин"
              className="block w-full aspect-[398/530.573] object-contain"
            />
          </motion.div>
        </div>

        {/* Center front: Begic (LCP candidate) */}
        <div className="pointer-events-none absolute bottom-[12px] sm:bottom-[-96px] lg:bottom-[-137px] left-[calc(50%+1px)] z-[6] w-[296px] sm:w-[390px] lg:w-[504px] -translate-x-1/2">
          <motion.div
            style={prefersReduced ? undefined : { y: centerY, x: centerPointerX, translateY: centerPointerY }}
            initial={{ opacity: 0, y: 60, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.08, ease: URAL_EASE }}
          >
            <img
              src={HERO_BEGIC}
              alt="Сильвие Бегич"
              fetchPriority="high"
              className="block w-full aspect-[504/671.881] object-contain"
            />
          </motion.div>
        </div>

        {/* Bottom dark readability scrim */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-1/2 z-[8] w-[100vw] -translate-x-1/2"
          style={{
            backgroundImage:
              'linear-gradient(180deg, rgba(24, 23, 21, 0) 0%, rgba(24, 23, 21, 0) 50%, rgba(24, 23, 21, 0.46) 72%, rgba(24, 23, 21, 0.84) 86%, rgba(24, 23, 21, 0.96) 100%)',
          }}
        />

        {/* Header */}
        <Header variant="hero" />

        {/* Bottom campaign strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.25, ease: URAL_EASE }}
          className="relative z-10 flex flex-col gap-4 sm:gap-5 md:flex-row md:items-end md:justify-between"
        >
          <div className="flex flex-col gap-1.5 sm:gap-2 text-[#fefefe]">
            <h1 className="font-display text-[30px] sm:text-[38px] lg:text-[46px] leading-[1.06] tracking-[-0.007em]">
              ВСЯ ВЕСНА НА АРЕНЕ
            </h1>
            <p className="text-[15px] sm:text-[18px] lg:text-[19px] font-medium leading-[1.3] tracking-[-0.015em] text-[#fefefe]/95">
              Один абонемент на <strong className="font-bold">7 домашних матчей</strong>
            </p>
          </div>

          <motion.div
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            transition={TACTILE_SPRING}
            className="w-full md:w-auto"
          >
            <Link
              to="/tickets?match=spartak-kostroma"
              className="group inline-flex h-[54px] sm:h-[60px] w-full md:w-auto items-center justify-between md:justify-center gap-6 rounded-full bg-[#eb6120] px-6 sm:px-7 text-[16px] sm:text-[18px] font-bold tracking-[-0.015em] text-[#171613] transition-colors hover:bg-[#f26c2d] active:bg-[#d95518]"
            >
              <span>Купить абонемент</span>
              <ArrowUpRight className="h-[22px] w-[22px] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
