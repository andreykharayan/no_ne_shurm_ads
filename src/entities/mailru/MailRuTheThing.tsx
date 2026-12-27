import { create } from "zustand";

interface MailRuState {
    mode: "open" | "close";
    switchMode: () => void;
}

export const useMailRuStore = create<MailRuState>((set) => ({
    mode: "close",
    switchMode: () => set((state) => ({mode: state.mode === "close" ? "open" : "close"}))
}));