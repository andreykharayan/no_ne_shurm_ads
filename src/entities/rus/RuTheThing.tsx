import { create } from "zustand";
import { type ListOfRuSites } from "../../stuff/types";

export interface RuState {
    mode: ListOfRuSites | null;
    switchMode: (mode: ListOfRuSites | null) => void;
}

export const useRuTheThingStore = create<RuState>((set) => ({
    mode: null,
    switchMode: (mode) => set({ mode })
})); 