import { AnimatedNumber } from '@/components/motion/AnimatedNumber';
import {
  ARENA_SECTORS,
  C102_MINIMAP_ROWS,
  C102_PRICE_RUB,
  C102_ROWS,
  C102_SEATS,
  C102_UNAVAILABLE,
} from '@/data/arena';
import type { MatchItem } from '@/data/matches';
import { TACTILE_SPRING, URAL_EASE } from '@/lib/motion';
import { cn, formatPriceRub } from '@/lib/utils';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';

export interface SelectedSeat {
  sector: string;
  stand: string;
  tier: string;
  row: number;
  seat: number;
  priceRub: number;
}

export function SeatStep({
  match,
  selectedSeat,
  onSelectSeat,
  onBack,
  onProceed,
}: {
  match: MatchItem;
  selectedSeat: SelectedSeat | null;
  onSelectSeat: (seat: SelectedSeat | null) => void;
  onBack: () => void;
  onProceed: () => void;
}) {
  const [hoveredSector, setHoveredSector] = useState<string | null>(null);
  const [unavailableNotice, setUnavailableNotice] = useState<string | null>(null);
  const [hoveredSeat, setHoveredSeat] = useState<{ row: number; seat: number } | null>(null);

  const handleSectorClick = (sectorId: string, available: boolean) => {
    if (available) {
      setUnavailableNotice(null);
    } else {
      setUnavailableNotice(`Сектор ${sectorId} недоступен в демо. Выберите C102.`);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.3, ease: URAL_EASE }}
    >
      {/* Header */}
      <div className="mb-5">
        <h1 className="font-display text-[34px] sm:text-[46px] leading-[1.06] text-[#171613]">
          ВЫБЕРИТЕ МЕСТО
        </h1>
        <p className="mt-2 text-[16px] sm:text-[18px] font-medium text-[#60605a]">
          {match.homeTeam} — {match.awayTeam} · {match.dateShort} · Екатеринбург Арена
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <span className="inline-flex rounded-full bg-[#fae8da] px-3.5 py-1 text-[12px] font-bold text-[#171613]">
            ДОМА
          </span>
          <span className="text-[14px] font-medium text-[#60605a]">
            {selectedSeat
              ? `ДЕМО · место ${selectedSeat.seat} выбрано`
              : 'ДЕМО · выберите свободное место в секторе C102'}
          </span>
        </div>
      </div>

      {/* 3-column layout matching Figma 190:2000 */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,394px)_minmax(0,1fr)_280px]">
        {/* Column 1: Stadium Bowl */}
        <div className="flex flex-col justify-between bg-[#f3f2ee] p-4">
          <div>
            <h2 className="text-[19px] font-bold text-[#171613]">1 · Выберите сектор</h2>
            <p className="mt-1 text-[14px] font-medium text-[#60605a]">
              Екатеринбург Арена · схема чаши
            </p>

            <div className="relative mt-4 rounded-[6px] bg-white p-2">
              <svg
                viewBox="0 0 362 272"
                className="w-full h-auto"
                role="img"
                aria-label="Схема чаши Екатеринбург Арены. Сектор C102 доступен."
              >
                <rect
                  x="8"
                  y="18"
                  width="346"
                  height="236"
                  rx="96"
                  fill="none"
                  stroke="#d4d0c8"
                  strokeWidth="2"
                />
                {/* Pitch */}
                <rect x="85" y="73" width="192" height="124" rx="1" fill="#ccdcc9" stroke="#a7b6a4" strokeWidth="1" />
                <rect x="90" y="78" width="182" height="114" fill="none" stroke="#ffffff" strokeWidth="1" />
                <line x1="181" y1="78" x2="181" y2="192" stroke="#ffffff" strokeWidth="1" />
                <circle cx="181" cy="135" r="12.5" fill="none" stroke="#ffffff" strokeWidth="1" />
                <rect x="90" y="104" width="28" height="62" fill="none" stroke="#ffffff" strokeWidth="1" />
                <rect x="244" y="104" width="28" height="62" fill="none" stroke="#ffffff" strokeWidth="1" />
                <rect x="90" y="121" width="10" height="27" fill="none" stroke="#ffffff" strokeWidth="1" />
                <rect x="262" y="121" width="10" height="27" fill="none" stroke="#ffffff" strokeWidth="1" />

                {ARENA_SECTORS.map((sec) => {
                  const isActive = sec.available;
                  const isHov = hoveredSector === sec.id;
                  const fill = isActive
                    ? '#eb6120'
                    : isHov
                    ? '#b5b1a7'
                    : sec.bgTone === 'dark'
                    ? '#bebbb1'
                    : sec.bgTone === 'mid'
                    ? '#cbc8be'
                    : sec.bgTone === 'closed'
                    ? '#e5e3dd'
                    : '#e6e2d8';

                  return (
                    <g
                      key={sec.id}
                      onClick={() => handleSectorClick(sec.id, sec.available)}
                      onMouseEnter={() => setHoveredSector(sec.id)}
                      onMouseLeave={() => setHoveredSector(null)}
                      className={sec.available ? 'cursor-pointer' : 'cursor-not-allowed'}
                    >
                      <rect
                        x={sec.left}
                        y={sec.top}
                        width={sec.width}
                        height={sec.height}
                        rx="2"
                        fill={fill}
                        stroke={isActive ? '#171613' : '#ffffff'}
                        strokeWidth={isActive ? 1.2 : 0.6}
                        className="transition-colors duration-150"
                      />
                      <text
                        x={sec.left + sec.width / 2}
                        y={sec.top + sec.height / 2 + 2.8}
                        textAnchor="middle"
                        fontSize={sec.fontSize ?? 8}
                        fontWeight={isActive ? '700' : '500'}
                        fill={sec.bgTone === 'closed' ? '#60605a' : '#171613'}
                        className="pointer-events-none select-none"
                      >
                        {sec.label}
                      </text>
                      {/* Unavailable × badge on hover per 187:32 */}
                      {isHov && !isActive && sec.bgTone !== 'closed' && (
                        <g className="pointer-events-none">
                          <circle cx={sec.left + sec.width - 1} cy={sec.top + 1} r="4.5" fill="#171613" />
                          <text
                            x={sec.left + sec.width - 1}
                            y={sec.top + 3.4}
                            textAnchor="middle"
                            fontSize="7"
                            fontWeight="700"
                            fill="#ffffff"
                          >
                            ×
                          </text>
                        </g>
                      )}
                    </g>
                  );
                })}

                <text x="181" y="12" textAnchor="middle" fontSize="9" fontWeight="700" fill="#60605a">
                  ТРИБУНА C
                </text>
                <text x="181" y="265" textAnchor="middle" fontSize="9" fontWeight="700" fill="#60605a">
                  ТРИБУНА A
                </text>
                <text x="14" y="139" textAnchor="middle" fontSize="11" fontWeight="700" fill="#171613">
                  B
                </text>
                <text x="348" y="139" textAnchor="middle" fontSize="11" fontWeight="700" fill="#171613">
                  D
                </text>
              </svg>
            </div>

            {unavailableNotice && (
              <p className="mt-2 rounded-[4px] bg-[#181715] px-3 py-1.5 text-[12px] font-medium text-[#fefefe]">
                {unavailableNotice}
              </p>
            )}
          </div>

          <div className="mt-4 flex items-center gap-3">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex h-[36px] cursor-pointer items-center rounded-full border border-[#d9d7d0] bg-white px-4 text-[14px] font-bold text-[#171613] transition-colors hover:border-[#171613]"
            >
              Изменить сектор
            </button>
            <span className="text-[13px] font-medium text-[#60605a]">
              Трибуна C · нижний ярус
            </span>
          </div>
        </div>

        {/* Column 2: Sector C102 Minimap + Zoomed Seat Matrix */}
        <div className="flex flex-col bg-[#f3f2ee] p-4">
          <h2 className="text-[19px] font-bold text-[#171613]">2 · Выберите место</h2>
          <p className="mt-1 text-[14px] font-medium text-[#60605a]">Сектор C102 · 21 ряд</p>

          {/* Minimap card */}
          <div className="mt-3 flex flex-col gap-3 rounded-[6px] bg-white p-3.5 sm:flex-row sm:items-center">
            <div className="relative flex flex-col items-center gap-[1.5px] shrink-0">
              <div className="flex flex-col items-center gap-[1.5px]">
                {C102_MINIMAP_ROWS.map((r) => (
                  <div
                    key={r.row}
                    className={cn(
                      'flex items-center gap-[1.5px]',
                      r.row >= 8 && r.row <= 12 && 'relative z-10'
                    )}
                  >
                    {r.row === 21 || r.row === 15 || r.row === 10 || r.row === 5 || r.row === 1 ? (
                      <span className="w-3.5 text-right pr-1 text-[7px] font-medium text-[#8b877d] tabular-nums">
                        {r.row}
                      </span>
                    ) : (
                      <span className="w-3.5" />
                    )}
                    {Array.from({ length: r.cols }, (_, ci) => {
                      const seatNum = ci + 1;
                      const isTarget =
                        selectedSeat?.row === r.row && selectedSeat?.seat === seatNum;
                      return (
                        <span
                          key={ci}
                          className={cn(
                            'block h-[3.5px] w-[5px] rounded-[0.5px]',
                            isTarget
                              ? 'bg-[#eb6120]'
                              : r.row >= 8 && r.row <= 12 && seatNum >= 7 && seatNum <= 18
                              ? 'bg-[#c5c2b9]'
                              : 'bg-[#e3e0d8]'
                          )}
                        />
                      );
                    })}
                  </div>
                ))}
              </div>
              {/* Zoom highlight box around rows 8–12 */}
              <div
                aria-hidden
                className="pointer-events-none absolute top-[43%] left-[33%] h-[24%] w-[45%] border-[1.5px] border-[#eb6120]"
              />
              <p className="mt-1 text-[8px] font-bold tracking-[0.06em] text-[#60605a]">ПОЛЕ</p>
            </div>

            <div className="min-w-0 flex-1">
              <p className="text-[14px] font-bold text-[#171613]">Весь блок C102</p>
              <p className="mt-1 text-[12px] leading-[1.35] text-[#60605a]">
                Реальная конфигурация рядов. Выделенный участок увеличен ниже.
              </p>
            </div>
          </div>

          {/* Zoomed seat matrix header */}
          <div className="mt-4 flex items-center justify-between text-[12px]">
            <span className="font-bold tracking-[0.02em] text-[#171613]">
              УВЕЛИЧЕНИЕ · РЯДЫ 8–12
            </span>
            <span className="font-medium text-[#60605a]">Места 7–18</span>
          </div>

          {/* Seat matrix */}
          <div className="mt-2 overflow-x-auto pb-1">
            <div className="min-w-[360px]">
              {/* Seat number header */}
              <div className="grid grid-cols-[20px_repeat(12,minmax(0,1fr))] gap-[5px] mb-1.5 text-center text-[10px] font-semibold text-[#60605a] tabular-nums">
                <span />
                {C102_SEATS.map((s) => (
                  <span key={s}>{s}</span>
                ))}
              </div>

              <div className="flex flex-col gap-[5px]">
                {C102_ROWS.map((row) => (
                  <div
                    key={row}
                    className="grid grid-cols-[20px_repeat(12,minmax(0,1fr))] items-center gap-[5px]"
                  >
                    <span className="text-[10px] font-bold text-[#60605a] tabular-nums">{row}</span>
                    {C102_SEATS.map((seat) => {
                      const key = `${row}-${seat}`;
                      const unavailable = C102_UNAVAILABLE.has(key);
                      const isSelected =
                        selectedSeat?.row === row && selectedSeat?.seat === seat;

                      return (
                        <motion.button
                          key={key}
                          type="button"
                          disabled={unavailable}
                          whileTap={!unavailable ? { scale: 0.85 } : undefined}
                          transition={TACTILE_SPRING}
                          onMouseEnter={() => !unavailable && setHoveredSeat({ row, seat })}
                          onMouseLeave={() => setHoveredSeat(null)}
                          onClick={() => {
                            if (unavailable) return;
                            if (isSelected) {
                              onSelectSeat(null);
                            } else {
                              onSelectSeat({
                                sector: 'C102',
                                stand: 'Трибуна C',
                                tier: 'нижний ярус',
                                row,
                                seat,
                                priceRub: C102_PRICE_RUB,
                              });
                            }
                          }}
                          aria-label={
                            unavailable
                              ? `Ряд ${row}, место ${seat} — недоступно`
                              : `Ряд ${row}, место ${seat}, ${formatPriceRub(C102_PRICE_RUB)}`
                          }
                          aria-pressed={isSelected}
                          className={cn(
                            'relative flex aspect-square w-full items-center justify-center rounded-[4px] border text-[11px] font-bold tabular-nums transition-colors duration-100',
                            unavailable
                              ? 'cursor-not-allowed border-[#9f9d95] bg-[#a8a69e] text-[#3a3833]'
                              : isSelected
                              ? 'cursor-pointer border-[2px] border-[#171613] bg-[#eb6120] text-[#171613] shadow-sm'
                              : 'cursor-pointer border-[#d5d3cd] bg-white text-[#171613] hover:border-[#eb6120] hover:bg-[#fae8da]'
                          )}
                        >
                          {unavailable ? (
                            <span aria-hidden className="text-[11px] leading-none font-bold">
                              ×
                            </span>
                          ) : isSelected ? (
                            <span>{seat}</span>
                          ) : null}
                        </motion.button>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Hover hint + Legend */}
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[11px] font-medium text-[#60605a]">
            <div className="flex flex-wrap items-center gap-3.5">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-3 w-3 rounded-[2px] border border-[#d5d3cd] bg-white" />
                Свободно
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="flex h-3 w-3 items-center justify-center rounded-[2px] bg-[#a8a69e] text-[9px] font-bold text-[#171613]">
                  ×
                </span>
                Недоступно
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-3 w-3 rounded-[2px] border border-[#171613] bg-[#eb6120]" />
                Выбрано
              </span>
            </div>
            {hoveredSeat && (
              <span className="font-bold text-[#171613] tabular-nums">
                Ряд {hoveredSeat.row} · место {hoveredSeat.seat} · {formatPriceRub(C102_PRICE_RUB)}
              </span>
            )}
          </div>
        </div>

        {/* Column 3: Dark Ticket Summary Card (190:1984 / 190:2889) */}
        <div
          data-theme="dark"
          className="dark-surface flex flex-col justify-between bg-[#171613] p-[18px] text-white"
        >
          <div>
            <h2 className="font-display text-[20px]">ВАШ БИЛЕТ</h2>
            <div className="my-4 h-px w-full bg-[#4d4a44]" />

            <p className="text-[24px] font-bold">Сектор C102</p>
            <p className="mt-1 text-[14px] font-medium text-[#c7c3b9]">Трибуна C · нижний ярус</p>

            <AnimatePresence mode="wait">
              {selectedSeat ? (
                <motion.p
                  key={`${selectedSeat.row}-${selectedSeat.seat}`}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2, ease: URAL_EASE }}
                  className="mt-3 text-[17px] font-bold text-[#eb6120] tabular-nums"
                >
                  Ряд {selectedSeat.row}, место {selectedSeat.seat}
                </motion.p>
              ) : (
                <motion.p
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="mt-3 text-[17px] font-bold text-white"
                >
                  Место не выбрано
                </motion.p>
              )}
            </AnimatePresence>

            <div className="mt-6 flex items-baseline justify-between">
              <span className="text-[14px] font-medium text-[#c7c3b9]">Количество</span>
              <span className="text-[16px] font-bold tabular-nums">
                {selectedSeat ? '1 билет' : '0 билетов'}
              </span>
            </div>

            <div className="my-4 h-px w-full bg-[#4d4a44]" />

            <p className="text-[14px] font-medium text-[#c7c3b9]">Итого (пример)</p>
            <div className="mt-1 font-display text-[36px] leading-tight text-white tabular-nums">
              {selectedSeat ? (
                <AnimatedNumber
                  value={selectedSeat.priceRub}
                  fromZero={false}
                  format={(v) => formatPriceRub(Math.round(v))}
                />
              ) : (
                '—'
              )}
            </div>
            <p className="mt-1 text-[12px] font-medium text-[#c7c3b9]">
              {selectedSeat ? 'Не действующий тариф' : 'Цена появится после выбора'}
            </p>
          </div>

          <motion.button
            type="button"
            disabled={!selectedSeat}
            whileTap={selectedSeat ? { scale: 0.96 } : undefined}
            transition={TACTILE_SPRING}
            onClick={onProceed}
            className={cn(
              'mt-6 flex h-[48px] w-full items-center justify-center rounded-full text-[16px] font-bold transition-colors duration-100',
              selectedSeat
                ? 'cursor-pointer bg-[#eb6120] text-[#171613] hover:bg-[#f26c2d] active:bg-[#d95518]'
                : 'cursor-not-allowed bg-[#605d56] text-[#d0cdc4]'
            )}
          >
            Проверить билет
          </motion.button>
        </div>
      </div>

      {/* Bottom helper line */}
      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex h-[36px] w-fit cursor-pointer items-center rounded-full border border-[#d9d7d0] bg-white px-5 text-[14px] font-bold text-[#171613] transition-colors hover:border-[#171613]"
        >
          ← К матчам
        </button>
        <p className="text-[13px] font-medium text-[#60605a]">
          Геометрия — по планам арены и ticket.fc-ural.ru. Статусы и цена — пример.
        </p>
      </div>
    </motion.div>
  );
}
