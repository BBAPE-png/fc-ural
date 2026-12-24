import { Drawer } from '@/components/ui/Drawer';
import { useAppState } from '@/context/AppStateContext';
import { MATCHES } from '@/data/matches';
import { NEWS_ITEMS } from '@/data/news';
import { PLAYERS } from '@/data/players';
import { SHOP_PRODUCTS } from '@/data/shop';
import { formatPriceRub } from '@/lib/utils';
import { ArrowRight, Search, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router';

export function SearchDrawer() {
  const { activeDrawer, closeDrawer, openPlayer, openNews, openShop } = useAppState();
  const isOpen = activeDrawer?.type === 'search';
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const q = query.trim().toLowerCase();

  const results = useMemo(() => {
    const players = PLAYERS.filter(
      (p) =>
        !q ||
        p.fullName.toLowerCase().includes(q) ||
        p.position.toLowerCase().includes(q) ||
        p.number.includes(q)
    ).slice(0, q ? 6 : 4);

    const matches = MATCHES.filter(
      (m) =>
        !q ||
        m.homeTeam.toLowerCase().includes(q) ||
        m.awayTeam.toLowerCase().includes(q) ||
        m.tour.toLowerCase().includes(q)
    ).slice(0, 3);

    const news = NEWS_ITEMS.filter(
      (n) => !q || n.title.toLowerCase().includes(q) || n.tag.toLowerCase().includes(q)
    ).slice(0, 3);

    const products = SHOP_PRODUCTS.filter(
      (s) => !q || s.name.toLowerCase().includes(q) || s.category.toLowerCase().includes(q)
    );

    return { players, matches, news, products };
  }, [q]);

  const hasAny =
    results.players.length > 0 ||
    results.matches.length > 0 ||
    results.news.length > 0 ||
    results.products.length > 0;

  return (
    <Drawer
      open={isOpen}
      onClose={closeDrawer}
      ariaLabel="Поиск по сайту"
      maxWidthClass="max-w-[600px]"
      theme="light"
    >
      <div className="flex flex-col p-5 sm:p-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <span className="h-[20px] w-[5px] bg-[#eb6120]" />
            <span className="font-display text-[22px] text-[#171613]">ПОИСК</span>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Закрыть поиск"
            className="flex h-[44px] w-[44px] cursor-pointer items-center justify-center rounded-full bg-white text-[#171613] hover:bg-[#e5e3dc]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <label className="relative block mb-7">
          <Search className="pointer-events-none absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-[#5f5e59]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Игрок, соперник, новость или товар…"
            className="h-[52px] w-full rounded-full border border-[#d5d3cd] bg-white pr-5 pl-12 text-[16px] font-medium text-[#171613] placeholder:text-[#86837c] focus:border-[#171613]"
          />
        </label>

        {!hasAny && (
          <p className="py-10 text-center text-[16px] font-medium text-[#5f5e59]">
            Ничего не нашлось по запросу «{query}».
          </p>
        )}

        {results.players.length > 0 && (
          <div className="mb-6">
            <p className="mb-2 text-[12px] font-bold tracking-[0.04em] text-[#5f5e59]">КОМАНДА</p>
            <div className="divide-y divide-[#d5d3cd] bg-white px-4">
              {results.players.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => openPlayer(PLAYERS.indexOf(p))}
                  className="flex w-full cursor-pointer items-center justify-between py-3 text-left transition-colors hover:text-[#eb6120]"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-display text-[18px] text-[#eb6120] w-8 tabular-nums">
                      {p.number}
                    </span>
                    <div>
                      <p className="text-[16px] font-bold">{p.fullName}</p>
                      <p className="text-[13px] text-[#5f5e59]">{p.position}</p>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-[#5f5e59]" />
                </button>
              ))}
            </div>
          </div>
        )}

        {results.matches.length > 0 && (
          <div className="mb-6">
            <p className="mb-2 text-[12px] font-bold tracking-[0.04em] text-[#5f5e59]">МАТЧИ</p>
            <div className="divide-y divide-[#d5d3cd] bg-white px-4">
              {results.matches.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => {
                    closeDrawer();
                    navigate(m.canBuyTickets ? `/tickets?match=${m.id}` : '/tickets');
                  }}
                  className="flex w-full cursor-pointer items-center justify-between py-3 text-left transition-colors hover:text-[#eb6120]"
                >
                  <div>
                    <p className="text-[16px] font-bold">
                      {m.homeTeam} — {m.awayTeam}
                    </p>
                    <p className="text-[13px] text-[#5f5e59]">
                      {m.dateShort} · {m.tour} · {m.venue}
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-[#5f5e59]" />
                </button>
              ))}
            </div>
          </div>
        )}

        {results.news.length > 0 && (
          <div className="mb-6">
            <p className="mb-2 text-[12px] font-bold tracking-[0.04em] text-[#5f5e59]">НОВОСТИ</p>
            <div className="divide-y divide-[#d5d3cd] bg-white px-4">
              {results.news.map((n) =>
                n.featured ? (
                  <button
                    key={n.id}
                    type="button"
                    onClick={() => openNews(n.id)}
                    className="flex w-full cursor-pointer items-center justify-between py-3 text-left transition-colors hover:text-[#eb6120]"
                  >
                    <span className="pr-3 text-[15px] font-bold">{n.title}</span>
                    <ArrowRight className="h-4 w-4 shrink-0 text-[#5f5e59]" />
                  </button>
                ) : (
                  <a
                    key={n.id}
                    href={n.url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex w-full items-center justify-between py-3 transition-colors hover:text-[#eb6120]"
                  >
                    <span className="pr-3 text-[15px] font-bold">{n.title}</span>
                    <ArrowRight className="h-4 w-4 shrink-0 text-[#5f5e59]" />
                  </a>
                )
              )}
            </div>
          </div>
        )}

        {results.products.length > 0 && (
          <div>
            <p className="mb-2 text-[12px] font-bold tracking-[0.04em] text-[#5f5e59]">МАГАЗИН</p>
            <div className="divide-y divide-[#d5d3cd] bg-white px-4">
              {results.products.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => openShop(s.id)}
                  className="flex w-full cursor-pointer items-center justify-between py-3 text-left transition-colors hover:text-[#eb6120]"
                >
                  <div>
                    <p className="text-[15px] font-bold">{s.name}</p>
                    <p className="text-[13px] text-[#5f5e59] tabular-nums">
                      {formatPriceRub(s.priceRub)}
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-[#5f5e59]" />
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </Drawer>
  );
}
