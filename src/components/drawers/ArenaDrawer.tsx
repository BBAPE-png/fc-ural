import { Drawer } from '@/components/ui/Drawer';
import { useAppState } from '@/context/AppStateContext';
import { ARENA_ROUTES, ARENA_SECTORS } from '@/data/arena';
import { TACTILE_SPRING } from '@/lib/motion';
import { cn } from '@/lib/utils';
import { ArrowUpRight, X } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';

export function ArenaDrawer() {
  const { activeDrawer, closeDrawer } = useAppState();
  const isOpen = activeDrawer?.type === 'arena';
  const [hoveredStand, setHoveredStand] = useState<'A' | 'B' | 'C' | 'D' | null>(null);

  return (
    <Drawer
      open={isOpen}
      onClose={closeDrawer}
      ariaLabel="Как добраться — Екатеринбург Арена"
      maxWidthClass="max-w-[648px]"
      theme="light"
    >
      <div className="flex flex-1 flex-col justify-between px-5 sm:px-10 pt-4 pb-8">
        <div>
          {/* Header row */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="h-[6px] w-[6px] rounded-full bg-[#eb6120]" />
              <span className="text-[14px] font-bold text-[#5f5e59]">Гид болельщика</span>
            </div>
            <button
              type="button"
              onClick={closeDrawer}
              aria-label="Закрыть гид"
              className="flex h-[44px] w-[44px] cursor-pointer items-center justify-center rounded-full bg-white text-[#171613] transition-colors hover:bg-[#e5e3dc]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <h2 className="mt-4 font-display text-[38px] sm:text-[50px] leading-[1.08] text-[#171613]">
            Как добраться
          </h2>
          <p className="mt-2 text-[17px] sm:text-[20px] font-medium text-[#171613]">
            Екатеринбург Арена · ул. Репина, 5
          </p>

          {/* Stands mini bowl card */}
          <a
            href="https://fc-ural.ru/areny/Ekaterinburg-Arena"
            target="_blank"
            rel="noreferrer"
            className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 sm:p-6 transition-shadow hover:shadow-md"
          >
            <div>
              <p className="text-[18px] font-medium text-[#5f5e59]">Трибуны</p>
              <p className="font-display text-[38px] sm:text-[42px] leading-tight text-[#171613]">
                A–D
              </p>
              <p className="mt-1 text-[15px] font-medium leading-[1.35] text-[#5f5e59]">
                Ищи свой вход
                <br />в билете
              </p>
              <div className="mt-3 flex gap-1.5">
                {(['A', 'B', 'C', 'D'] as const).map((stand) => (
                  <span
                    key={stand}
                    onMouseEnter={(e) => {
                      e.preventDefault();
                      setHoveredStand(stand);
                    }}
                    onMouseLeave={() => setHoveredStand(null)}
                    className={cn(
                      'inline-flex h-7 w-7 items-center justify-center rounded-[3px] text-[12px] font-bold transition-colors',
                      hoveredStand === stand
                        ? 'bg-[#eb6120] text-[#171613]'
                        : 'bg-[#f3f2ee] text-[#171613]'
                    )}
                  >
                    {stand}
                  </span>
                ))}
              </div>
            </div>

            {/* Compact SVG bowl */}
            <div className="relative mx-auto sm:mx-0 w-[260px] shrink-0 aspect-[362/272]">
              <svg viewBox="0 0 362 272" className="h-full w-full" aria-label="Схема трибун A–D">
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
                  const highlighted = hoveredStand === sec.stand;
                  return (
                    <rect
                      key={sec.id}
                      x={sec.left}
                      y={sec.top}
                      width={sec.width}
                      height={sec.height}
                      rx="2"
                      fill={
                        highlighted
                          ? '#eb6120'
                          : sec.bgTone === 'closed'
                          ? '#e5e3dd'
                          : '#d5d3cd'
                      }
                      stroke="#ffffff"
                      strokeWidth="0.8"
                      className="transition-colors duration-200"
                    />
                  );
                })}

                <text x="181" y="12" textAnchor="middle" fontSize="14" fontWeight="700" fill={hoveredStand === 'C' ? '#eb6120' : '#171613'}>
                  C
                </text>
                <text x="181" y="266" textAnchor="middle" fontSize="14" fontWeight="700" fill={hoveredStand === 'A' ? '#eb6120' : '#171613'}>
                  A
                </text>
                <text x="13" y="140" textAnchor="middle" fontSize="14" fontWeight="700" fill={hoveredStand === 'B' ? '#eb6120' : '#171613'}>
                  B
                </text>
                <text x="348" y="140" textAnchor="middle" fontSize="14" fontWeight="700" fill={hoveredStand === 'D' ? '#eb6120' : '#171613'}>
                  D
                </text>
              </svg>
            </div>
          </a>

          {/* Routes list */}
          <h3 className="mt-8 font-display text-[26px] sm:text-[29px] text-[#171613]">
            Дорога на матч
          </h3>
          <div className="mt-4 divide-y divide-[#d5d3cd]">
            {ARENA_ROUTES.map((route) => (
              <div
                key={route.mode}
                className="grid grid-cols-[100px_1fr] sm:grid-cols-[145px_1fr] gap-2 py-3.5"
              >
                <span className="text-[14px] sm:text-[15px] font-bold text-[#5f5e59] pt-0.5">
                  {route.mode}
                </span>
                <div>
                  <p className="text-[16px] sm:text-[18px] font-bold leading-snug text-[#171613]">
                    {route.place}
                  </p>
                  <p className="mt-0.5 text-[14px] text-[#5f5e59]">{route.detail}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-5 grid grid-cols-[100px_1fr] sm:grid-cols-[145px_1fr] gap-2 border-t border-[#d5d3cd] pt-4">
            <span className="text-[14px] sm:text-[15px] font-bold text-[#5f5e59]">На машине</span>
            <p className="text-[15px] leading-[1.4] text-[#171613]">
              Перед выездом проверь в анонсе матча, где разрешена парковка.
            </p>
          </div>
        </div>

        {/* Bottom CTAs */}
        <div className="mt-8 flex flex-col gap-2">
          <motion.a
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
            transition={TACTILE_SPRING}
            href="https://yandex.ru/maps/org/yekaterinburg_arena/1036422350/"
            target="_blank"
            rel="noreferrer"
            className="flex h-[56px] w-full items-center justify-center gap-2 bg-[#eb6120] text-[17px] sm:text-[18px] font-bold text-[#171613] transition-colors hover:bg-[#f26c2d]"
          >
            <span>Открыть в Яндекс Картах</span>
            <ArrowUpRight className="h-5 w-5" />
          </motion.a>
          <a
            href="https://ekt-arena.ru/kontakty/"
            target="_blank"
            rel="noreferrer"
            className="flex h-[44px] w-full items-center justify-center gap-1.5 text-[14px] font-medium text-[#5f5e59] transition-colors hover:text-[#171613]"
          >
            <span>Контакты арены</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </Drawer>
  );
}
