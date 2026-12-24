import { Reveal } from '@/components/motion/Reveal';
import { useAppState } from '@/context/AppStateContext';
import { SHOP_PRODUCTS } from '@/data/shop';
import { formatPriceRub } from '@/lib/utils';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

export function ShopSection() {
  const { openShop } = useAppState();

  return (
    <section id="shop" className="w-full scroll-mt-16 bg-[#f3f2ee]">
      <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-8 sm:py-16 lg:px-14 lg:pt-[70px] lg:pb-[52px]">
        <Reveal>
          <div className="mb-8 sm:mb-9 flex items-center justify-between gap-4">
            <h2 className="font-display text-[32px] sm:text-[48px] lg:text-[59px] leading-[1.1] tracking-[-0.012em] text-[#171613]">
              КЛУБНЫЙ МАГАЗИН
            </h2>
            <a
              href="https://shop.fc-ural.ru/"
              target="_blank"
              rel="noreferrer"
              className="group inline-flex h-[44px] shrink-0 items-center gap-2.5 rounded-full border border-[#52504b] px-4 sm:px-[18px] text-[14px] sm:text-[16px] font-semibold tracking-[-0.01em] text-[#171613] transition-colors hover:bg-[#181715] hover:text-white"
            >
              <span>Весь каталог</span>
              <ArrowRight className="h-[18px] w-[18px] transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-5">
          {SHOP_PRODUCTS.map((product, idx) => {
            const inner = (
              <>
                <div className="relative h-[400px] sm:h-[460px] lg:h-[512px] w-full overflow-hidden bg-[#2b2a29]">
                  <div className="absolute inset-0 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]">
                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                      className={product.cropClass}
                    />
                  </div>
                  <span className="absolute top-4 right-4 flex h-[44px] w-[44px] items-center justify-center rounded-full border border-[#171613]/15 bg-white text-[#171613] shadow-[0_4px_10px_rgba(23,22,19,0.16)] transition-all duration-300 group-hover:bg-[#eb6120] group-hover:border-[#eb6120]">
                    <ArrowUpRight className="h-[22px] w-[22px] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>

                <div className="flex flex-col gap-1 text-left">
                  <span className="text-[20px] sm:text-[22px] font-bold leading-[1.2] tracking-[-0.02em] text-[#171613] transition-colors group-hover:text-[#eb6120]">
                    {product.name}
                  </span>
                  <span className="text-[18px] sm:text-[19px] font-medium leading-[1.2] text-[#3d3b34] tabular-nums">
                    {formatPriceRub(product.priceRub)}
                  </span>
                </div>
              </>
            );

            return (
              <Reveal key={product.id} delay={idx * 0.06}>
                {product.hasQuickView ? (
                  <button
                    type="button"
                    onClick={() => openShop(product.id)}
                    className="group flex w-full cursor-pointer flex-col gap-[15px]"
                  >
                    {inner}
                  </button>
                ) : (
                  <a
                    href={product.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex w-full flex-col gap-[15px]"
                  >
                    {inner}
                  </a>
                )}
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
