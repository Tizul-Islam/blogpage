import { create } from "zustand";

interface ModalState {
  isSearchOpen: boolean;
  inSignInOpen: boolean;
  inSignUpOpen: boolean;
  openSignIn: () => void;
  closeSignIn: () => void;
  openSearch: () => void;
  closeSearch: () => void;
  closeAll: () => void;
}

export const useModalStore = create<ModalState>((set) => ({
  isSearchOpen: false,
  inSignInOpen: false,
  inSignUpOpen: false,
  openSignIn: () => set({ inSignInOpen: true, isSearchOpen: false }),
  closeSignIn: () => set({ inSignInOpen: false }),
  openSearch: () => set({ isSearchOpen: true, inSignInOpen: false }),
  closeSearch: () => set({ isSearchOpen: false }),
  closeAll: () => set({ inSignInOpen: false, isSearchOpen: false }),
}));
