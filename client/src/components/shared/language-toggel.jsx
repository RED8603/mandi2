import { Languages } from "lucide-react";
import { useLanguage } from "../../stores/store";
import { Button } from "../ui/button";

export function LanguageToggle() {
    const { toggleLanguage, isEnglish } = useLanguage();

    return (
        <Button
            variant="ghost"
            size="sm"
            onClick={toggleLanguage}
            className="flex items-center space-x-2 px-3 py-2 rounded-lg hover:bg-accent transition-colors duration-200"
            aria-label="Toggle language"
        >
            <Languages className="h-4 w-4" />
            <span className="text-sm font-medium">{isEnglish ? "اردو" : "English"}</span>
        </Button>
    );
}
