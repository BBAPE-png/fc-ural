import { Reveal } from '@/components/motion/Reveal';
import { useAppState } from '@/context/AppStateContext';
import { NEWS_ITEMS } from '@/data/news';
import { TACTILE_SPRING } from '@/lib/motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';

export function NewsSection() {
  const { openNews } = useAppState();
  const featured = NEWS_ITEMS[0];
  const secondary = NEWS_ITEMS.slice(1);

  return (
    <section id="news" className="w-full scroll-mt-16 bg-[#f3f2ee]">
      <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-8 sm:py-16 lg:px-14 lg:pt-[66px] lg:pb-[80px]">
        <Reveal>
          <div className="mb-8 sm:mb-9 flex items-center justify-between gap-4">
            <h2 className="font-display text-[36px] sm:text-[48px] lg:text-[59px] leading-[1.1] tracking-[-0.012em] text-[#171613]">
              НОВОСТИ
            </h2>
            <a
              href="https://fc-ural.ru/novosti"
              target="_blank"
              rel="noreferrer"
              className="group inline-flex h-[44px] items-center gap-3 rounded-full border border-[#b8b5ad] px-4 text-[15px] sm:text-[16px] font-semibold tracking-[-0.01em] text-[#171613] transition-colors hover:border-[#171613] hover:bg-white"
            >
              <span>Все новости</span>
              <ArrowRight className="h-[18px] w-[18px] transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_548px] lg:gap-9">
          {/* Featured match report */}
          <Reveal className="flex">
            <button
              type="button"
              onClick={() => openNews(featured.id)}
              className="group relative flex min-h-[380px] sm:min-h-[460px] lg:min-h-[486px] w-full cursor-pointer flex-col items-start justify-end overflow-hidden p-6 sm:p-8 text-left"
            >
              <img
                src={featured.image}
                alt={featured.title}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
              />
              <div
                aria-hidden
                className="absolute inset-0"
                style={{
                  backgroundImage:
                    'linear-gradient(180deg, rgba(23, 22, 19, 0) 0%, rgba(23, 22, 19, 0) 29%, rgba(23, 22, 19, 0.35) 44%, rgba(23, 22, 19, 0.80) 65%, rgba(23, 22, 19, 0.96) 100%)',
                }}
              />
              <div className="relative z-10 flex w-full flex-col items-start gap-3.5">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex h-[27px] items-center rounded-[4px] bg-[#eb6120] px-2.5 text-[12px] font-bold text-[#171613]">
                    {featured.tag}
                  </span>
                  <span className="text-[12px] sm:text-[13px] font-bold tracking-[0.03em] text-[#fefefe]">
                    {featured.metaLine}
                  </span>
                </div>
                <h3 className="max-w-[680px] text-[26px] sm:text-[34px] lg:text-[40px] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#fefefe]">
                  {featured.title}
                </h3>
                <motion.span
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  transition={TACTILE_SPRING}
                  className="inline-flex h-[44px] items-center gap-3 rounded-full bg-white px-4 text-[16px] font-semibold text-[#171613] transition-colors group-hover:bg-[#eb6120]"
                >
                  <span>Читать отчёт</span>
                  <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                </motion.span>
              </div>
            </button>
          </Reveal>

          {/* Secondary news list */}
          <Reveal delay={0.08} className="flex flex-col divide-y divide-[#d5d3cd]">
            {secondary.map((item, idx) => (
              <a
                key={item.id}
                href={item.url}
                target="_blank"
                rel="noreferrer"
                className={`group flex items-center gap-4 ${
                  idx === 0 ? 'pb-6' : idx === secondary.length - 1 ? 'pt-6' : 'py-6'
                }`}
              >
                <div className="relative h-[96px] w-[118px] sm:h-[129px] sm:w-[158px] shrink-0 overflow-hidden bg-[#d5d3cd]">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
                  />
                </div>
                <div className="flex min-w-0 flex-1 flex-col gap-2 sm:gap-3">
                  <p className="text-[12px] sm:text-[13px] font-bold tracking-[0.03em] text-[#5f5e59]">
                    {item.dateLabel}
                  </p>
                  <p className="text-[17px] sm:text-[21px] lg:text-[23px] font-bold leading-[1.2] tracking-[-0.026em] text-[#171613] transition-colors group-hover:text-[#eb6120]">
                    {item.title}
                  </p>
                </div>
                <span className="hidden sm:inline-flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-full border border-[#b8b5ad] text-[#171613] transition-all duration-300 group-hover:border-[#171613] group-hover:bg-[#181715] group-hover:text-white">
                  <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </a>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
