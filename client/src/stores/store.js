import { create } from "zustand";
import { persist } from "zustand/middleware";
import { createThemeSlice } from "./slices/theme-slice";
import { createLanguageSlice } from "./slices/language-slice";

// Create the main store with persistence
export const useAppStore = create(
    persist(
        (...args) => ({
            ...createThemeSlice(...args),
            ...createLanguageSlice(...args),
        }),
        {
            name: "mandi-app-storage",
            partialize: (state) => ({ 
                theme: state.theme,
                language: state.language 
            }),
        }
    )
);

// Theme hooks
export const useTheme = () => {
    const theme = useAppStore((state) => state.theme);
    const resolvedTheme = useAppStore((state) => state.resolvedTheme);
    const setTheme = useAppStore((state) => state.setTheme);
    const toggleTheme = useAppStore((state) => state.toggleTheme);
    const initializeTheme = useAppStore((state) => state.initializeTheme);

    return {
        theme,
        resolvedTheme,
        setTheme,
        toggleTheme,
        initializeTheme,
        // Helper methods
        isLight: resolvedTheme === "light",
        isDark: resolvedTheme === "dark",
        isSystem: theme === "system",
    };
};

// Language hooks
export const useLanguage = () => {
    const language = useAppStore((state) => state.language);
    const setLanguage = useAppStore((state) => state.setLanguage);
    const toggleLanguage = useAppStore((state) => state.toggleLanguage);
    const initializeLanguage = useAppStore((state) => state.initializeLanguage);

    return {
        language,
        setLanguage,
        toggleLanguage,
        initializeLanguage,
        // Helper methods
        isEnglish: language === "en",
        isUrdu: language === "ur",
    };
};

// For components that only need the resolved theme (light/dark)
export const useResolvedTheme = () => {
    const resolvedTheme = useAppStore((state) => state.resolvedTheme);
    return resolvedTheme;
};

// For components that only need theme actions
export const useThemeActions = () => {
    const setTheme = useAppStore((state) => state.setTheme);
    const toggleTheme = useAppStore((state) => state.toggleTheme);
    return { setTheme, toggleTheme };
};

// For components that only need language actions
export const useLanguageActions = () => {
    const setLanguage = useAppStore((state) => state.setLanguage);
    const toggleLanguage = useAppStore((state) => state.toggleLanguage);
    return { setLanguage, toggleLanguage };
};