import { Moon, Sun, Monitor } from "lucide-react";
import { useTheme } from "../../stores/store";
import { Button } from "../ui/button";

export function ThemeToggle() {
    const { theme, setTheme, isDark } = useTheme();

    const getIcon = () => {
        switch (theme) {
            case "light":
                return <Sun className="h-4 w-4" />;
            case "dark":
                return <Moon className="h-4 w-4" />;
            case "system":
                return <Monitor className="h-4 w-4" />;
            default:
                return <Monitor className="h-4 w-4" />;
        }
    };

    const getNextTheme = () => {
        switch (theme) {
            case "light":
                return "dark";
            case "dark":
                return "system";
            case "system":
                return "light";
            default:
                return "light";
        }
    };

    return (
        <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(getNextTheme())}
            className="relative h-9 w-9 rounded-md"
            aria-label="Toggle theme"
            title={`Current: ${theme} (${isDark ? "dark" : "light"})`}
        >
            {getIcon()}
            <span className="sr-only">Toggle theme</span>
        </Button>
    );
}
