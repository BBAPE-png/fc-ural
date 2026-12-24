import { Reveal } from '@/components/motion/Reveal';
import { NEXT_HOME_MATCH, NEXT_MATCH } from '@/data/matches';
import { TACTILE_SPRING } from '@/lib/motion';
import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

export function NextMatchBar() {
  const scrollToMatches = () => {
    document.getElementById('matches')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section className="w-full border-b border-[#e8e5de] bg-white">
      <Reveal className="mx-auto max-w-[1440px] px-4 py-6 sm:px-8 lg:px-14 lg:py-0">
        <div className="flex flex-col gap-6 lg:min-h-[164px] lg:flex-row lg:items-center lg:justify-between">
          {/* Left meta column */}
          <div className="flex flex-col gap-1.5 lg:w-[270px]">
            <div className="flex items-center justify-between lg:flex-col lg:items-start lg:gap-1.5">
              <p className="text-[12px] sm:text-[13px] font-bold tracking-[0.02em] text-[#66635e]">
                БЛИЖАЙШИЙ МАТЧ
              </p>
              <span className="inline-flex rounded-[2px] bg-[#181715] px-2 py-1 text-[11px] sm:text-[12px] font-bold tracking-[0.03em] text-[#fefefe]">
                ВЫЕЗДНОЙ МАТЧ
              </span>
            </div>
            <p className="text-[12px] sm:text-[13px] font-bold tracking-[0.03em] text-[#5f5e59]">
              ЛИГА PARI · {NEXT_MATCH.tour} · {NEXT_MATCH.city?.toUpperCase()}
            </p>
            <p className="font-display text-[23px] sm:text-[25px] leading-[1.15] tracking-[-0.007em] text-[#171613]">
              {NEXT_MATCH.dateFull.toUpperCase()}
            </p>
          </div>

          {/* Center matchup */}
          <div className="flex items-center justify-between gap-3 sm:justify-center sm:gap-[22px]">
            <div className="flex flex-col items-center gap-2 sm:flex-row sm:gap-[22px]">
              <span className="order-2 sm:order-1 font-display text-[17px] sm:text-[28px] lg:text-[34px] leading-[1.1] tracking-[-0.007em] text-[#171613] whitespace-nowrap">
                ТОРПЕДО М
              </span>
              <img
                src={NEXT_MATCH.homeLogo}
                alt="Торпедо М"
                className="order-1 sm:order-2 h-[54px] w-[54px] sm:h-[68px] sm:w-[68px] object-contain"
              />
            </div>

            <span className="font-display text-[16px] sm:text-[20px] text-[#5f5e59] shrink-0">VS</span>

            <div className="flex flex-col items-center gap-2 sm:flex-row sm:gap-[22px]">
              <img
                src={NEXT_MATCH.awayLogo}
                alt="ФК «Урал»"
                className="h-[58px] w-[52px] sm:h-[74px] sm:w-[66px] object-contain"
              />
              <span className="font-display text-[17px] sm:text-[28px] lg:text-[34px] leading-[1.1] tracking-[-0.007em] text-[#171613] whitespace-nowrap">
                УР<span className="tracking-[0.023em]">А</span>Л
              </span>
            </div>
          </div>

          {/* Right next home match + CTA */}
          <div className="relative flex flex-col gap-2 lg:w-[352px] lg:pl-6 lg:border-l lg:border-[#d8d5ce]">
            <div className="hidden lg:block">
              <p className="text-[12px] font-bold tracking-[0.02em] text-[#66635e]">
                БЛИЖАЙШАЯ ДОМАШНЯЯ ИГРА
              </p>
              <p className="mt-1 text-[17px] font-bold text-[#181715]">
                {NEXT_HOME_MATCH.dateShort} · {NEXT_HOME_MATCH.awayTeam}
              </p>
            </div>
            <motion.button
              type="button"
              onClick={scrollToMatches}
              whileTap={{ scale: 0.97 }}
              transition={TACTILE_SPRING}
              className="group mt-0 lg:mt-2 inline-flex h-[44px] w-full sm:w-fit cursor-pointer items-center justify-between sm:justify-center gap-6 rounded-full bg-[#f3f2ee] px-6 text-[16px] sm:text-[17px] font-bold tracking-[-0.015em] text-[#171613] transition-colors hover:bg-[#e5e2da]"
            >
              <span>Календарь матчей</span>
              <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
            </motion.button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
