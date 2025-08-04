import { create } from 'zustand';

interface ModalStore {
  isLoginPromptModalOpen: boolean;
  openLoginPromptModal: () => void;
  closeLoginPromptModal: () => void;
}

const useModalsStore = create<ModalStore>()((set) => ({
  isLoginPromptModalOpen: false,
  openLoginPromptModal: () => set({ isLoginPromptModalOpen: true }),
  closeLoginPromptModal: () => set({ isLoginPromptModalOpen: false }),
}));

export default useModalsStore;
