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

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:flex lg:items-center lg:justify-between gap-6 lg:gap-10 flex-1 lg:pl-12">
            {PARTNERS.map((partner) => (
              <div
                key={partner.name}
                className="flex h-[68px] sm:h-[76px] items-center justify-center lg:justify-end"
              >
                <img
                  src={partner.logo}
                  alt={partner.name}
                  loading="lazy"
                  className={`max-h-[76px] object-contain grayscale opacity-75 transition-all duration-300 hover:grayscale-0 hover:opacity-100 ${partner.widthClass}`}
                />
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
