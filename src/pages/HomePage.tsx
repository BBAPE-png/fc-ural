import { Footer } from '@/components/layout/Footer';
import { ArenaSection } from '@/components/sections/ArenaSection';
import { HeroSection } from '@/components/sections/HeroSection';
import { NewsSection } from '@/components/sections/NewsSection';
import { NextMatchBar } from '@/components/sections/NextMatchBar';
import { PartnersSection } from '@/components/sections/PartnersSection';
import { SeasonSection } from '@/components/sections/SeasonSection';
import { ShopSection } from '@/components/sections/ShopSection';
import { SquadSection } from '@/components/sections/SquadSection';
import { useEffect } from 'react';
import { useLocation } from 'react-router';

export function HomePage() {
  const { hash, state } = useLocation();

  useEffect(() => {
    const targetId = (state as { scrollTo?: string } | null)?.scrollTo || hash.replace('#', '');
    if (!targetId) return;
    window.setTimeout(() => {
      document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  }, [hash, state]);

  return (
    <main className="min-h-svh w-full bg-[#f3f2ee]">
      <HeroSection />
      <NextMatchBar />
      <NewsSection />
      <SeasonSection />
      <SquadSection />
      <ArenaSection />
      <ShopSection />
      <PartnersSection />
      <Footer />
    </main>
  );
}
