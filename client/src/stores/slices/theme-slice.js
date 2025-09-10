

// Theme types
export const THEME_TYPES = {
    LIGHT: "light",
    DARK: "dark",
    SYSTEM: "system",
};

// Theme slice interface
export const createThemeSlice = (set, get) => ({
    // State
    theme: THEME_TYPES.SYSTEM, // Default theme preference
    resolvedTheme: "light", // The actual theme being used (resolves "system")

    // Actions
    setTheme: (newTheme) => {
        const newResolvedTheme = resolveTheme(newTheme);

        set({
            theme: newTheme,
            resolvedTheme: newResolvedTheme,
        });

        applyTheme(newResolvedTheme);
    },

    toggleTheme: () => {
        const currentTheme = get().theme;
        let newTheme;

        // Smart toggle logic
        if (currentTheme === THEME_TYPES.SYSTEM) {
            // If system, toggle to opposite of current system theme
            const systemTheme = getSystemTheme();
            newTheme = systemTheme === "light" ? THEME_TYPES.DARK : THEME_TYPES.LIGHT;
        } else {
            // If explicit theme, toggle to opposite
            newTheme = currentTheme === THEME_TYPES.LIGHT ? THEME_TYPES.DARK : THEME_TYPES.LIGHT;
        }

        get().setTheme(newTheme);
    },

    initializeTheme: () => {
        if (typeof window === "undefined") return;

        // Get stored theme preference
        const storedTheme = localStorage.getItem("mandi-theme");
        const initialTheme = storedTheme || THEME_TYPES.SYSTEM;
        const initialResolvedTheme = resolveTheme(initialTheme);

        set({
            theme: initialTheme,
            resolvedTheme: initialResolvedTheme,
        });

        applyTheme(initialResolvedTheme);

        // Listen for system theme changes
        const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
        const handleSystemThemeChange = () => {
            const currentTheme = get().theme;
            if (currentTheme === THEME_TYPES.SYSTEM) {
                const newResolvedTheme = getSystemTheme();
                set({ resolvedTheme: newResolvedTheme });
                applyTheme(newResolvedTheme);
            }
        };

        mediaQuery.addEventListener("change", handleSystemThemeChange);

        // Cleanup function to remove the event listener
        return () => mediaQuery.removeEventListener("change", handleSystemThemeChange);
    },
});

// Helper function to get system theme
const getSystemTheme = () => {
    if (typeof window === "undefined") return "light";
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
};

// Helper function to resolve theme
const resolveTheme = (theme) => {
    return theme === THEME_TYPES.SYSTEM ? getSystemTheme() : theme;
};

// Helper function to apply theme to DOM
const applyTheme = (resolvedTheme) => {
    if (typeof window === "undefined") return;

    const root = document.documentElement;
    root.classList.remove("light", "dark");
    root.classList.add(resolvedTheme);

    // Update meta theme-color for mobile browsers
    const metaThemeColor = document.querySelector('meta[name="theme-color"]');
    if (metaThemeColor) {
        metaThemeColor.setAttribute("content", resolvedTheme === "dark" ? "#0f172a" : "#ffffff");
    }
};
