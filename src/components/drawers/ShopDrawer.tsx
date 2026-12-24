import { Drawer } from '@/components/ui/Drawer';
import { useAppState } from '@/context/AppStateContext';
import { SHOP_PRODUCTS } from '@/data/shop';
import { TACTILE_SPRING } from '@/lib/motion';
import { cn, formatPriceRub } from '@/lib/utils';
import { ArrowUpRight, Check, X } from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useState } from 'react';

export function ShopDrawer() {
  const { activeDrawer, closeDrawer, cartCount, addToCart } = useAppState();
  const isOpen = activeDrawer?.type === 'shop';
  const productId = activeDrawer?.type === 'shop' ? activeDrawer.productId : SHOP_PRODUCTS[0].id;
  const product = SHOP_PRODUCTS.find((p) => p.id === productId) ?? SHOP_PRODUCTS[0];

  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    setSelectedSize(null);
    setJustAdded(false);
  }, [product.id, isOpen]);

  const handleAdd = () => {
    if (!selectedSize) return;
    addToCart(product.id, selectedSize);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1800);
  };

  return (
    <Drawer
      open={isOpen}
      onClose={closeDrawer}
      ariaLabel={`Магазин — ${product.name}`}
      maxWidthClass="max-w-[980px]"
      theme="light"
    >
      {/* Header */}
      <div className="mx-5 sm:mx-10 flex h-[80px] shrink-0 items-center justify-between border-b border-[#dad8d3]">
        <div className="flex items-center gap-2">
          <span className="h-[21px] w-[5px] bg-[#eb6120]" />
          <span className="font-display text-[21px] text-[#171613]">МАГАЗИН</span>
        </div>

        <div className="flex items-center gap-4 sm:gap-6">
          <div className="flex items-center gap-1.5">
            <span className="text-[13px] font-medium text-[#171613]">Корзина</span>
            <motion.span
              key={cartCount}
              initial={{ scale: 0.7 }}
              animate={{ scale: 1 }}
              transition={TACTILE_SPRING}
              className={cn(
                'flex h-[26px] min-w-[26px] items-center justify-center rounded-full px-1.5 text-[13px] font-bold tabular-nums',
                cartCount > 0 ? 'bg-[#eb6120] text-[#171613]' : 'bg-[#181715] text-white'
              )}
            >
              {cartCount}
            </motion.span>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Закрыть магазин"
            className="flex h-[44px] w-[44px] cursor-pointer items-center justify-center rounded-full bg-white text-[#171613] transition-colors hover:bg-[#e5e3dc]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col justify-between px-5 sm:px-10 py-8 sm:py-10">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-[416px_minmax(0,1fr)] md:gap-9">
          <div>
            <div className="relative h-[400px] sm:h-[497px] w-full overflow-hidden bg-[#2b2a29]">
              <img src={product.image} alt={product.name} className={product.cropClass} />
            </div>
            <p className="mt-3 text-[13px] font-medium text-[#5f5e59]">{product.caption}</p>
          </div>

          <div className="flex flex-col">
            <p className="text-[15px] font-medium text-[#5f5e59]">{product.category}</p>
            <h2 className="mt-2 font-display text-[36px] sm:text-[44px] leading-[1.06] text-[#171613]">
              {product.drawerLines[0]}
              <br />
              {product.drawerLines[1]}
            </h2>
            <p className="mt-4 text-[30px] sm:text-[32px] font-bold text-[#171613] tabular-nums">
              {formatPriceRub(product.priceRub)}
            </p>

            {/* Specs */}
            <div className="mt-8 grid grid-cols-3 gap-4">
              {product.specs.map((spec) => (
                <div key={spec.label}>
                  <p className="text-[12px] font-medium text-[#5f5e59]">{spec.label}</p>
                  <p className="mt-1 text-[16px] font-bold text-[#171613]">{spec.value}</p>
                </div>
              ))}
            </div>

            {/* Sizes */}
            <div className="mt-8">
              <p className="mb-2.5 text-[15px] font-bold text-[#171613]">Размер</p>
              <div className="grid grid-cols-5 gap-1.5">
                {product.sizes.map((size) => {
                  const active = selectedSize === size;
                  return (
                    <motion.button
                      key={size}
                      type="button"
                      whileTap={{ scale: 0.94 }}
                      transition={TACTILE_SPRING}
                      onClick={() => {
                        setSelectedSize(size);
                        setJustAdded(false);
                      }}
                      aria-pressed={active}
                      className={cn(
                        'flex h-[48px] cursor-pointer items-center justify-center border text-[15px] sm:text-[16px] font-bold transition-colors',
                        active
                          ? 'border-[#181715] bg-[#181715] text-white'
                          : 'border-[#cfcdc7] bg-white text-[#171613] hover:border-[#181715]'
                      )}
                    >
                      {size}
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* Add to cart CTA */}
            <div className="mt-6">
              <motion.button
                type="button"
                disabled={!selectedSize}
                onClick={handleAdd}
                whileTap={selectedSize ? { scale: 0.97 } : undefined}
                transition={TACTILE_SPRING}
                className={cn(
                  'flex h-[54px] w-full items-center justify-center gap-2 text-[16px] font-bold transition-colors duration-100',
                  !selectedSize
                    ? 'cursor-not-allowed bg-[#dad8d3] text-[#58564f]'
                    : justAdded
                    ? 'cursor-pointer bg-[#181715] text-white'
                    : 'cursor-pointer bg-[#eb6120] text-[#171613] hover:bg-[#f26c2d]'
                )}
              >
                {justAdded ? (
                  <span className="inline-flex items-center gap-2">
                    <Check className="h-5 w-5 text-[#eb6120]" />
                    Добавлено (размер {selectedSize})
                  </span>
                ) : selectedSize ? (
                  <span>Добавить в корзину · {formatPriceRub(product.priceRub)}</span>
                ) : (
                  <span>Выберите размер</span>
                )}
              </motion.button>
              <p className="mt-2.5 text-[13px] font-medium text-[#5f5e59]">
                Демо-корзина. Заказ не оформляется.
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-10 flex items-center justify-between border-t border-[#dad8d3] pt-5">
          <span className="text-[14px] font-medium text-[#5f5e59]">ФК «Урал» · Екатеринбург</span>
          <a
            href={product.url}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex h-[44px] items-center gap-1.5 text-[14px] font-bold text-[#171613] transition-colors hover:text-[#eb6120]"
          >
            <span>В официальном магазине</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </Drawer>
  );
}
