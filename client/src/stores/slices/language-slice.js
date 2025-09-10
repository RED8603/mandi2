// Language types
export const LANGUAGE_TYPES = {
    ENGLISH: "en",
    URDU: "ur",
};

// Language slice interface
export const createLanguageSlice = (set, get) => ({
    // State
    language: LANGUAGE_TYPES.ENGLISH, // Default language

    // Actions
    setLanguage: (newLanguage) => {
        set({ language: newLanguage });
        // Update document direction for RTL support
        if (typeof document !== "undefined") {
            document.documentElement.setAttribute("dir", newLanguage === LANGUAGE_TYPES.URDU ? "rtl" : "ltr");
            document.documentElement.setAttribute("lang", newLanguage);
        }
    },

    toggleLanguage: () => {
        const currentLanguage = get().language;
        const newLanguage = currentLanguage === LANGUAGE_TYPES.ENGLISH ? LANGUAGE_TYPES.URDU : LANGUAGE_TYPES.ENGLISH;
        get().setLanguage(newLanguage);
    },

    initializeLanguage: () => {
        if (typeof window === "undefined") return;

        // Get stored language preference
        const storedLanguage = localStorage.getItem("mandi-language");
        const initialLanguage = storedLanguage || LANGUAGE_TYPES.ENGLISH;

        set({ language: initialLanguage });

        // Apply language settings
        if (typeof document !== "undefined") {
            document.documentElement.setAttribute("dir", initialLanguage === LANGUAGE_TYPES.URDU ? "rtl" : "ltr");
            document.documentElement.setAttribute("lang", initialLanguage);
        }
    },

    // Helper methods
    isEnglish: () => get().language === LANGUAGE_TYPES.ENGLISH,
    isUrdu: () => get().language === LANGUAGE_TYPES.URDU,
});
