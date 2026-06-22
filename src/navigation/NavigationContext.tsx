import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from 'react';

import type {MenuCategoryId} from '../data/menu';
import type {AppPhase, GuestOverlay, GuestTab} from './types';

type NavigationContextValue = {
  phase: AppPhase;
  activeTab: GuestTab;
  overlay: GuestOverlay;
  finishLoader: () => void;
  finishOnboarding: () => void;
  selectTab: (tab: GuestTab) => void;
  openEventDetail: (eventId: string) => void;
  openAttractionDetail: (attractionId: string) => void;
  openMenuCategory: (categoryId: MenuCategoryId) => void;
  openCart: (returnToCategoryId?: MenuCategoryId) => void;
  goBack: () => void;
  closeOverlay: () => void;
};

const NavigationContext = createContext<NavigationContextValue | null>(null);

export function NavigationProvider({children}: {children: React.ReactNode}) {
  const [phase, setPhase] = useState<AppPhase>('Loader');
  const [activeTab, setActiveTab] = useState<GuestTab>('ServicesTab');
  const [overlay, setOverlay] = useState<GuestOverlay>({type: 'none'});

  const finishLoader = useCallback(() => {
    setPhase('Onboarding');
  }, []);

  const finishOnboarding = useCallback(() => {
    setPhase('Main');
  }, []);

  const selectTab = useCallback((tab: GuestTab) => {
    setActiveTab(tab);
    setOverlay({type: 'none'});
  }, []);

  const openEventDetail = useCallback((eventId: string) => {
    setOverlay({type: 'EventDetail', eventId});
  }, []);

  const openAttractionDetail = useCallback((attractionId: string) => {
    setOverlay({type: 'AttractionDetail', attractionId});
  }, []);

  const openMenuCategory = useCallback((categoryId: MenuCategoryId) => {
    setOverlay({type: 'MenuCategory', categoryId});
  }, []);

  const openCart = useCallback((returnToCategoryId?: MenuCategoryId) => {
    setOverlay({type: 'Cart', returnToCategoryId});
  }, []);

  const goBack = useCallback(() => {
    setOverlay(current => {
      if (current.type === 'Cart' && current.returnToCategoryId) {
        return {
          type: 'MenuCategory',
          categoryId: current.returnToCategoryId,
        };
      }
      return {type: 'none'};
    });
  }, []);

  const closeOverlay = useCallback(() => {
    setOverlay({type: 'none'});
  }, []);

  const value = useMemo(
    () => ({
      phase,
      activeTab,
      overlay,
      finishLoader,
      finishOnboarding,
      selectTab,
      openEventDetail,
      openAttractionDetail,
      openMenuCategory,
      openCart,
      goBack,
      closeOverlay,
    }),
    [
      phase,
      activeTab,
      overlay,
      finishLoader,
      finishOnboarding,
      selectTab,
      openEventDetail,
      openAttractionDetail,
      openMenuCategory,
      openCart,
      goBack,
      closeOverlay,
    ],
  );

  return (
    <NavigationContext.Provider value={value}>
      {children}
    </NavigationContext.Provider>
  );
}

export function useAppNavigation() {
  const context = useContext(NavigationContext);
  if (!context) {
    throw new Error('useAppNavigation must be used within NavigationProvider');
  }
  return context;
}
