import { create } from 'zustand';

interface MISEState {
  // Navigation
  activeSection: string;
  setActiveSection: (section: string) => void;
  mobileNavOpen: boolean;
  setMobileNavOpen: (open: boolean) => void;
  toggleMobileNav: () => void;
  scrolled: boolean;
  setScrolled: (scrolled: boolean) => void;

  // Dining filter
  activeDiningCategory: string;
  setActiveDiningCategory: (category: string) => void;

  // Attractions tab
  activeAttractionTab: string;
  setActiveAttractionTab: (tab: string) => void;

  // Contact form
  formSubmitted: boolean;
  setFormSubmitted: (submitted: boolean) => void;
}

export const useMISEStore = create<MISEState>((set) => ({
  // Navigation
  activeSection: 'hero',
  setActiveSection: (section) => set({ activeSection: section }),
  mobileNavOpen: false,
  setMobileNavOpen: (open) => set({ mobileNavOpen: open }),
  toggleMobileNav: () => set((state) => ({ mobileNavOpen: !state.mobileNavOpen })),
  scrolled: false,
  setScrolled: (scrolled) => set({ scrolled }),

  // Dining filter
  activeDiningCategory: 'all',
  setActiveDiningCategory: (category) => set({ activeDiningCategory: category }),

  // Attractions tab
  activeAttractionTab: 'nickelodeon',
  setActiveAttractionTab: (tab) => set({ activeAttractionTab: tab }),

  // Contact form
  formSubmitted: false,
  setFormSubmitted: (submitted) => set({ formSubmitted: submitted }),
}));
