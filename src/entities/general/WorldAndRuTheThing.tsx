import { create } from "zustand";

interface WorldAndRuState {
    mode: "world" | "rus";
    switchMode: () => void;
}

export const useWorldAndRuStore = create<WorldAndRuState>((set) => ({
    mode: "world",
    switchMode: () => set((state) => ({mode: state.mode === "world" ? "rus" : "world"}))
}));