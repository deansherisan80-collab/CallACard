import { create } from 'zustand';

export type ModalId =
  | 'rules'
  | 'fair'
  | 'history'
  | 'bets'
  | 'responsible'
  | 'support'
  | 'profile';

interface UiState {
  activeModal: ModalId | null;
  open: (id: ModalId) => void;
  close: () => void;
}

export const useUiStore = create<UiState>((set) => ({
  activeModal: null,
  open: (id) => set({ activeModal: id }),
  close: () => set({ activeModal: null }),
}));
