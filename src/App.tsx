import { ArenaDrawer } from '@/components/drawers/ArenaDrawer';
import { NewsDrawer } from '@/components/drawers/NewsDrawer';
import { PlayerDrawer } from '@/components/drawers/PlayerDrawer';
import { SearchDrawer } from '@/components/drawers/SearchDrawer';
import { ShopDrawer } from '@/components/drawers/ShopDrawer';
import { MobileMenuOverlay } from '@/components/layout/Header';
import { AppStateProvider } from '@/context/AppStateContext';
import { HomePage } from '@/pages/HomePage';
import { TicketsPage } from '@/pages/TicketsPage';
import { ReactLenis } from 'lenis/react';
import { MotionConfig, useReducedMotion } from 'motion/react';
import { useEffect } from 'react';
import { HashRouter, Route, Routes, useLocation } from 'react-router';

function ScrollToTopOnRoute() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, [pathname, hash]);

  return null;
}

function AppShell() {
  const prefersReduced = useReducedMotion();

  const content = (
    <HashRouter>
      <ScrollToTopOnRoute />
      <AppStateProvider>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/tickets" element={<TicketsPage />} />
        </Routes>
        <MobileMenuOverlay />
        <PlayerDrawer />
        <ArenaDrawer />
        <NewsDrawer />
        <ShopDrawer />
        <SearchDrawer />
      </AppStateProvider>
    </HashRouter>
  );

  if (prefersReduced) {
    return <MotionConfig reducedMotion="user">{content}</MotionConfig>;
  }

  return (
    <MotionConfig reducedMotion="user">
      <ReactLenis root options={{ lerp: 0.1, duration: 1.05, smoothWheel: true }}>
        {content}
      </ReactLenis>
    </MotionConfig>
  );
}

export default AppShell;
