import { useState } from "react";
import { Menu, X, Apple } from "lucide-react";
import { Button } from "../ui/button";
import { Typography } from "../ui/typography";
import { ThemeToggle } from "../shared/theme-toggel";
import { useLanguage } from "../../stores/store";
import { LanguageToggle } from "../shared/language-toggel";

const navigationItems = {
    en: [
        { label: "Home", href: "#home" },
        { label: "About", href: "#about" },
        { label: "Services", href: "#services" },
        { label: "Products", href: "#products" },
        { label: "Contact", href: "#contact" },
    ],
    ur: [
        { label: "ہوم", href: "#home" },
        { label: "ہمارے بارے میں", href: "#about" },
        { label: "خدمات", href: "#services" },
        { label: "مصنوعات", href: "#products" },
        { label: "رابطہ", href: "#contact" },
    ],
};

export function Navigation() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const { isEnglish } = useLanguage();
    const currentLang = isEnglish ? "en" : "ur";
    const items = navigationItems[currentLang];

    return (
        <nav className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/80 backdrop-blur-md">
            <div className="container mx-auto px-4">
                <div className="flex h-16 items-center justify-between">
                    {/* Logo */}
                    <div className="flex items-center space-x-3">
                        <div className="p-2 rounded-lg bg-primary/10">
                            <Apple className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                            <Typography variant="h6" className="font-bold">
                                Mandi Marketplace
                            </Typography>
                            <Typography variant="small" className="text-muted-foreground urdu-text">
                                سبزی و فروٹ منڈی
                            </Typography>
                        </div>
                    </div>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-6">
                        {items.map((item) => (
                            <a
                                key={item.href}
                                href={item.href}
                                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-200"
                            >
                                {item.label}
                            </a>
                        ))}
                    </div>

                    {/* Desktop Actions */}
                    <div className="hidden md:flex items-center space-x-3">
                        <LanguageToggle />
                        <ThemeToggle />
                        <Button size="sm">{isEnglish ? "Login" : "لاگ ان"}</Button>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden">
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            aria-label="Toggle menu"
                        >
                            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                        </Button>
                    </div>
                </div>

                {/* Mobile Navigation */}
                {isMenuOpen && (
                    <div className="md:hidden border-t border-border/50 bg-background/95 backdrop-blur-md">
                        <div className="px-2 pt-2 pb-3 space-y-1">
                            {items.map((item) => (
                                <a
                                    key={item.href}
                                    href={item.href}
                                    className="block px-3 py-2 text-base font-medium text-muted-foreground hover:text-foreground hover:bg-accent rounded-md transition-colors duration-200"
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    {item.label}
                                </a>
                            ))}
                            <div className="flex items-center justify-between px-3 py-2 border-t border-border/50 mt-2">
                                <LanguageToggle />
                                <ThemeToggle />
                                <Button size="sm">{isEnglish ? "Login" : "لاگ ان"}</Button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </nav>
    );
}
