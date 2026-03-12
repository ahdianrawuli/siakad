import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useMenuStore = create(
    persist(
        (set) => ({
            menus: [],
            publicMenus: [],
            setMenus: (menus) => set({ menus }),
            setPublicMenus: (publicMenus) => set({ publicMenus }),
            clearMenus: () => set({ menus: [] }),
            clearPublicMenus: () => set({ publicMenus: [] }),
        }),
        {
            name: "siakad-cms-menu-storage",
        }
    )
);