import { Reveal } from '@/components/motion/Reveal';
import { PARTNERS } from '@/data/partners';
import { ArrowRight } from 'lucide-react';

export function PartnersSection() {
  return (
    <section className="w-full bg-white">
      <Reveal className="mx-auto max-w-[1440px] px-4 py-10 sm:px-8 lg:px-14 lg:py-[44px]">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-col items-start gap-0.5 shrink-0">
            <h2 className="font-display text-[25px] sm:text-[27px] leading-[1.2] tracking-[-0.007em] text-[#171613]">
              ПАРТНЁРЫ
            </h2>
            <a
              href="https://fc-ural.ru/klub/sponsory-i-partnyory"
              target="_blank"
              rel="noreferrer"
              className="group inline-flex h-[44px] items-center gap-3 text-[16px] font-semibold tracking-[-0.01em] text-[#171613] transition-colors hover:text-[#eb6120]"
            >
              <span>Все партнёры</span>
              <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>

          <div className="min-w-0 flex-1 lg:pl-10">
            <div className="partners-marquee partners-marquee-mask relative overflow-hidden py-2">
              <div className="partners-marquee-track">
                {[0, 1].map((copyIndex) => (
                  <div
                    key={copyIndex}
                    aria-hidden={copyIndex === 1 ? 'true' : undefined}
                    className={`flex shrink-0 items-center gap-10 sm:gap-14 pr-10 sm:pr-14${copyIndex === 1 ? ' partners-marquee-clone' : ''}`}
                  >
                    {PARTNERS.map((partner) => (
                      <a
                        key={`${copyIndex}-${partner.name}`}
                        href={partner.href}
                        target="_blank"
                        rel="noreferrer"
                        title={partner.name}
                        tabIndex={copyIndex === 1 ? -1 : undefined}
                        className="flex h-[68px] sm:h-[76px] shrink-0 items-center justify-center rounded-sm"
                      >
                        <img
                          src={partner.logo}
                          alt={copyIndex === 0 ? partner.name : ''}
                          loading="lazy"
                          draggable={false}
                          className={`object-contain grayscale opacity-70 transition-all duration-300 hover:grayscale-0 hover:opacity-100 hover:scale-[1.05] ${partner.sizeClass} ${partner.blendClass ?? ''}`}
                        />
                      </a>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
