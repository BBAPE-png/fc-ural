import { Drawer } from '@/components/ui/Drawer';
import { useAppState } from '@/context/AppStateContext';
import { NEWS_ITEMS } from '@/data/news';
import { TACTILE_SPRING } from '@/lib/motion';
import { ArrowUpRight, X } from 'lucide-react';
import { motion } from 'motion/react';

export function NewsDrawer() {
  const { activeDrawer, closeDrawer } = useAppState();
  const isOpen = activeDrawer?.type === 'news';
  const article = NEWS_ITEMS[0];

  return (
    <Drawer
      open={isOpen}
      onClose={closeDrawer}
      ariaLabel={article.title}
      maxWidthClass="max-w-[760px]"
      theme="light"
    >
      {/* Charcoal header bar per Figma 289:306 */}
      <div className="flex h-[72px] shrink-0 items-center justify-between bg-[#181715] px-5 sm:px-10">
        <div className="flex items-center gap-3">
          <span className="h-[17px] w-[4px] bg-[#eb6120]" />
          <span className="text-[18px] sm:text-[19px] font-bold text-white">Новости клуба</span>
        </div>
        <button
          type="button"
          onClick={closeDrawer}
          aria-label="Закрыть новость"
          className="flex h-[44px] w-[44px] cursor-pointer items-center justify-center rounded-full border border-[#b7b5af] text-white transition-colors hover:border-white hover:bg-[#2b2a29]"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Article body */}
      <div className="flex flex-1 flex-col gap-5 px-5 sm:px-10 py-8">
        <div className="flex items-center gap-3.5">
          <span className="inline-flex h-[24px] items-center rounded-[3px] bg-[#eb6120] px-2.5 text-[13px] font-bold text-[#181715]">
            Итог матча
          </span>
          <span className="text-[14px] font-medium text-[#5f5e59]">{article.dateLabel}</span>
        </div>

        <h2 className="font-display text-[30px] sm:text-[42px] leading-[1.09] tracking-[-0.015em] text-[#181715]">
          {article.title}
        </h2>

        {/* Split photo + score card */}
        <div className="grid grid-cols-1 sm:grid-cols-[minmax(0,1fr)_206px] overflow-hidden bg-[#181715]">
          <div className="relative h-[210px] sm:h-[230px] w-full overflow-hidden">
            <img
              src={article.image}
              alt={article.title}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="flex flex-col justify-between bg-[#181715] p-5">
            <p className="text-[13px] font-medium text-[#b7b5af]">Лига PARI · 21-й тур</p>
            <p className="my-2 font-display text-[60px] sm:text-[70px] leading-none tracking-[-0.04em] text-[#eb6120] tabular-nums">
              {article.score}
            </p>
            <div>
              <p className="text-[20px] font-bold text-[#fefefe]">{article.matchLine}</p>
              <p className="text-[14px] text-[#b7b5af]">{article.city}</p>
            </div>
          </div>
        </div>

        <p className="text-[21px] sm:text-[25px] font-bold leading-[1.24] tracking-[-0.011em] text-[#181715]">
          {article.lead}
        </p>

        {/* Match moments */}
        <div className="flex flex-col gap-3.5">
          {article.moments?.map((moment) => (
            <div key={moment.minute} className="flex items-start gap-3">
              <span className="w-[46px] shrink-0 text-[20px] font-bold leading-[27px] text-[#181715] tabular-nums">
                {moment.minute}
              </span>
              <p className="text-[17px] sm:text-[18px] leading-[1.45] text-[#181715]">
                {moment.text}
              </p>
            </div>
          ))}
        </div>

        <div className="pt-3">
          <motion.a
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            transition={TACTILE_SPRING}
            href={article.url}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex h-[50px] items-center gap-4 rounded-full bg-[#181715] px-6 text-[16px] font-bold text-white transition-colors hover:bg-[#eb6120] hover:text-[#171613]"
          >
            <span>Полный отчёт на fc-ural.ru</span>
            <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </motion.a>
        </div>
      </div>
    </Drawer>
  );
}
