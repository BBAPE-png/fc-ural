import type { SelectedSeat } from '@/components/tickets/SeatStep';
import type { MatchItem } from '@/data/matches';
import { TACTILE_SPRING, URAL_EASE } from '@/lib/motion';
import { formatPriceRub } from '@/lib/utils';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router';

export function VerifyStep({
  match,
  seat,
  onEditSeat,
  onBackToMatches,
}: {
  match: MatchItem;
  seat: SelectedSeat;
  onEditSeat: () => void;
  onBackToMatches: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.3, ease: URAL_EASE }}
    >
      <div className="mb-7">
        <h1 className="font-display text-[34px] sm:text-[42px] leading-[1.08] text-[#171613]">
          ПРОВЕРЬТЕ БИЛЕТ
        </h1>
        <p className="mt-2 text-[16px] sm:text-[17px] font-medium text-[#60605a]">
          Убедитесь, что матч и выбранное место верны.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_359px]">
        {/* Match & seat details */}
        <div className="flex flex-col justify-between bg-[#f3f2ee] p-5 sm:p-6">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[12px] font-bold tracking-[0.03em] text-[#60605a]">МАТЧ</span>
              <span className="inline-flex rounded-full bg-[#fae8da] px-4 py-1 text-[12px] font-bold text-[#171613]">
                ДОМА · {match.tour}
              </span>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-4 sm:gap-6">
              <div className="flex items-center gap-3">
                <img
                  src={match.homeLogo}
                  alt={match.homeTeam}
                  className="h-12 w-12 object-contain"
                />
                <span className="text-[22px] sm:text-[26px] font-bold text-[#171613]">
                  {match.homeTeam}
                </span>
              </div>
              <span className="text-[24px] font-bold text-[#171613]">—</span>
              <div className="flex items-center gap-3">
                <img
                  src={match.awayLogo}
                  alt={match.awayTeam}
                  className="h-12 w-12 object-contain"
                />
                <span className="text-[22px] sm:text-[26px] font-bold text-[#171613]">
                  {match.awayTeam}
                </span>
              </div>
            </div>

            <p className="mt-4 text-[17px] font-bold text-[#171613]">
              {match.dateFull} · Время уточняется
            </p>
            <p className="mt-1 text-[15px] font-medium text-[#60605a]">
              {match.stadium ?? 'Екатеринбург Арена · ул. Репина, 5'}
            </p>
          </div>

          <div className="mt-6 border-t border-[#d9d7d0] pt-5 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[12px] font-bold tracking-[0.02em] text-[#60605a]">
                ВЫБРАННОЕ МЕСТО
              </p>
              <p className="mt-1 text-[20px] sm:text-[22px] font-bold text-[#171613] tabular-nums">
                Сектор {seat.sector} · ряд {seat.row} · место {seat.seat}
              </p>
            </div>
            <motion.button
              type="button"
              whileTap={{ scale: 0.96 }}
              transition={TACTILE_SPRING}
              onClick={onEditSeat}
              className="inline-flex h-[43px] w-fit cursor-pointer items-center rounded-full border border-[#d9d7d0] bg-white px-6 text-[15px] font-bold text-[#171613] transition-colors hover:border-[#171613]"
            >
              Изменить место
            </motion.button>
          </div>
        </div>

        {/* Summary card */}
        <div
          data-theme="dark"
          className="dark-surface flex flex-col justify-between bg-[#171613] p-5 sm:p-6 text-white"
        >
          <div>
            <h2 className="font-display text-[22px]">К ОФОРМЛЕНИЮ</h2>
            <div className="my-4 h-px w-full bg-[#4d4a44]" />
            <div className="flex items-baseline justify-between">
              <span className="text-[18px] font-medium">1 билет</span>
              <span className="text-[20px] font-bold tabular-nums">
                {formatPriceRub(seat.priceRub)}
              </span>
            </div>
            <p className="mt-1 text-[13px] font-medium text-[#c7c3b9]">Пример цены · не тариф</p>
            <div className="my-4 h-px w-full bg-[#4d4a44]" />
            <div className="flex items-baseline justify-between">
              <span className="text-[16px] font-medium">Итого</span>
              <span className="font-display text-[36px] tabular-nums">
                {formatPriceRub(seat.priceRub)}
              </span>
            </div>
          </div>

          <div className="mt-6">
            <button
              type="button"
              disabled
              className="flex h-[46px] w-full cursor-not-allowed items-center justify-center rounded-full bg-[#605d56] text-[16px] font-bold text-[#d0cdc4]"
            >
              Оформление недоступно
            </button>
            <p className="mt-2.5 text-[13px] font-medium text-[#c7c3b9]">
              Демо · оплатить невозможно
            </p>
            <a
              href="https://ticket.fc-ural.ru/"
              target="_blank"
              rel="noreferrer"
              className="group mt-3 inline-flex items-center gap-1.5 text-[13px] font-bold text-[#eb6120] hover:underline"
            >
              <span>Официальный портал ticket.fc-ural.ru</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>

      <p className="mt-5 text-[14px] font-medium leading-[1.4] text-[#60605a]">
        Далее — официальный билетный портал: вход или регистрация, затем оформление. В концепте оплата не подключена.
      </p>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={onBackToMatches}
          className="inline-flex h-[38px] cursor-pointer items-center rounded-full border border-[#d9d7d0] bg-white px-5 text-[15px] font-bold text-[#171613] transition-colors hover:border-[#171613]"
        >
          ← К матчам
        </button>
        <Link
          to="/"
          className="inline-flex h-[38px] items-center rounded-full bg-[#171613] px-5 text-[15px] font-bold text-white transition-colors hover:bg-[#eb6120] hover:text-[#171613]"
        >
          На главную
        </Link>
        <p className="text-[14px] font-medium text-[#60605a]">
          Демонстрация завершена: можно изменить место, выбрать другой матч или вернуться на главную.
        </p>
      </div>
    </motion.div>
  );
}
