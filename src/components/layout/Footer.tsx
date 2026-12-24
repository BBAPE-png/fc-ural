import { CLUB_CREST_FOOTER } from '@/data/matches';
import { FOOTER_COLUMNS, SOCIAL_LINKS } from '@/data/partners';

export function Footer() {
  return (
    <footer
      data-theme="dark"
      className="dark-surface w-full bg-[#181715] text-[#fefefe] pt-12 pb-8 sm:pt-[56px] sm:pb-[30px]"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-14 flex flex-col gap-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.25fr)_176px_176px_150px_214px_220px] lg:gap-5">
          {/* Crest */}
          <div className="flex flex-col items-start gap-4">
            <img
              src={CLUB_CREST_FOOTER}
              alt="Герб ФК «Урал»"
              loading="lazy"
              className="h-[88px] w-[79px] sm:h-[106px] sm:w-[95px] object-contain"
            />
            <p className="text-[17px] font-semibold tracking-[-0.015em] text-[#fefefe]">
              ФК «Урал» · Екатеринбург
            </p>
          </div>

          {/* Link columns */}
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title} className="flex flex-col gap-1">
              <p className="mb-1 text-[18px] font-semibold tracking-[-0.015em] text-[#fefefe]">
                {col.title}
              </p>
              {col.links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-[32px] items-center text-[16px] font-medium tracking-[-0.01em] text-[#b7b5af] transition-colors hover:text-[#eb6120]"
                >
                  {link.label}
                </a>
              ))}
            </div>
          ))}

          {/* Socials */}
          <div className="flex flex-col gap-2">
            <p className="text-[18px] font-semibold tracking-[-0.015em] text-[#fefefe]">
              Социальные сети
            </p>
            <div className="flex items-center gap-1">
              {SOCIAL_LINKS.map((soc) => (
                <a
                  key={soc.name}
                  href={soc.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={soc.name}
                  className="inline-flex h-[44px] w-[44px] items-center justify-center rounded-full transition-colors hover:bg-[#2b2a29]"
                >
                  <img
                    src={soc.icon}
                    alt=""
                    loading="lazy"
                    className={`${soc.sizeClass} object-contain`}
                  />
                </a>
              ))}
            </div>
          </div>

          {/* Contacts */}
          <div className="flex flex-col gap-1.5">
            <p className="text-[18px] font-semibold tracking-[-0.015em] text-[#fefefe]">
              Связь с клубом
            </p>
            <a
              href="tel:+73432377070"
              className="text-[21px] sm:text-[23px] font-bold tracking-[-0.026em] text-[#fefefe] transition-colors hover:text-[#eb6120] whitespace-nowrap"
            >
              +7 (343) 237-70-70
            </a>
            <a
              href="mailto:info@fc-ural.ru"
              className="text-[18px] font-medium tracking-[-0.015em] text-[#eb6120] transition-opacity hover:opacity-80"
            >
              info@fc-ural.ru
            </a>
          </div>
        </div>

        {/* Monumental footer lockup: УРАЛ ════ 1930 */}
        <div
          aria-hidden
          className="flex items-center gap-3 sm:gap-6 lg:gap-8 overflow-hidden pt-2 select-none"
        >
          <span className="font-display text-[clamp(48px,13.6vw,196px)] leading-[0.95] tracking-[-0.008em] text-[#eb6120] whitespace-nowrap">
            УР<span className="tracking-[0.023em]">А</span>Л
          </span>
          <div className="flex flex-1 flex-col gap-[3px] sm:gap-[5px] lg:gap-[6px] min-w-[24px]">
            <span className="h-[2px] lg:h-[3px] w-full bg-[#eb6120]" />
            <span className="h-[3px] lg:h-[6px] w-full bg-[#eb6120]" />
            <span className="h-[5px] lg:h-[10px] w-full bg-[#eb6120]" />
            <span className="h-[7px] lg:h-[14px] w-full bg-[#eb6120]" />
            <span className="h-[9px] lg:h-[18px] w-full bg-[#eb6120]" />
          </div>
          <span className="font-display text-[clamp(48px,13.6vw,196px)] leading-[0.95] tracking-[-0.008em] text-[#eb6120] whitespace-nowrap tabular-nums">
            1930
          </span>
        </div>

        <div className="h-px w-full bg-[#403f3b]" />

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-[13px] sm:text-[14px] font-medium text-[#b7b5af]">
          <p>© Футбольный клуб «Урал»</p>
          <p>Сетевое издание «ФК „Урал“» · 18+</p>
          <a
            href="https://fc-ural.ru/politika-v-oblasti-obrabotki-personalnykh-dannykh"
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-[#fefefe]"
          >
            Политика обработки персональных данных
          </a>
        </div>
      </div>
    </footer>
  );
}
