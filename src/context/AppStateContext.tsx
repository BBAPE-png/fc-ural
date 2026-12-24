import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';

export type ActiveDrawer =
  | { type: 'player'; playerIndex: number }
  | { type: 'arena' }
  | { type: 'news'; newsId?: string }
  | { type: 'shop'; productId: string }
  | { type: 'search' }
  | null;

export interface CartItem {
  productId: string;
  size: string;
  quantity: number;
}

interface AppStateContextValue {
  activeDrawer: ActiveDrawer;
  openPlayer: (index: number) => void;
  openArena: () => void;
  openNews: (newsId?: string) => void;
  openShop: (productId: string) => void;
  openSearch: () => void;
  closeDrawer: () => void;
  setPlayerIndex: (index: number) => void;

  isMobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;

  cartItems: CartItem[];
  cartCount: number;
  addToCart: (productId: string, size: string) => void;
  clearCart: () => void;
}

const AppStateContext = createContext<AppStateContextValue | null>(null);

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [activeDrawer, setActiveDrawer] = useState<ActiveDrawer>(null);
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  const openPlayer = useCallback((playerIndex: number) => {
    setMobileMenuOpen(false);
    setActiveDrawer({ type: 'player', playerIndex });
  }, []);

  const openArena = useCallback(() => {
    setMobileMenuOpen(false);
    setActiveDrawer({ type: 'arena' });
  }, []);

  const openNews = useCallback((newsId?: string) => {
    setMobileMenuOpen(false);
    setActiveDrawer({ type: 'news', newsId });
  }, []);

  const openShop = useCallback((productId: string) => {
    setMobileMenuOpen(false);
    setActiveDrawer({ type: 'shop', productId });
  }, []);

  const openSearch = useCallback(() => {
    setMobileMenuOpen(false);
    setActiveDrawer({ type: 'search' });
  }, []);

  const closeDrawer = useCallback(() => {
    setActiveDrawer(null);
  }, []);

  const setPlayerIndex = useCallback((playerIndex: number) => {
    setActiveDrawer({ type: 'player', playerIndex });
  }, []);

  const addToCart = useCallback((productId: string, size: string) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.productId === productId && i.size === size);
      if (existing) {
        return prev.map((i) =>
          i.productId === productId && i.size === size ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { productId, size, quantity: 1 }];
    });
  }, []);

  const clearCart = useCallback(() => setCartItems([]), []);

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const value = useMemo<AppStateContextValue>(
    () => ({
      activeDrawer,
      openPlayer,
      openArena,
      openNews,
      openShop,
      openSearch,
      closeDrawer,
      setPlayerIndex,
      isMobileMenuOpen,
      setMobileMenuOpen,
      cartItems,
      cartCount,
      addToCart,
      clearCart,
    }),
    [
      activeDrawer,
      openPlayer,
      openArena,
      openNews,
      openShop,
      openSearch,
      closeDrawer,
      setPlayerIndex,
      isMobileMenuOpen,
      cartItems,
      cartCount,
      addToCart,
      clearCart,
    ]
  );

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
}

export function useAppState() {
  const ctx = useContext(AppStateContext);
  if (!ctx) throw new Error('useAppState must be used inside AppStateProvider');
  return ctx;
}
