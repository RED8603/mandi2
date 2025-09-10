import { useEffect } from "react";
import { useTheme, useLanguage } from "./stores/store";
import "./index.css";
import { Navigation } from "./components/layout/navigation";
import { HeroSection } from "./components/sctions/hero-section";
import { FeaturesSection } from "./components/sctions/features-section";
import { ContactSection } from "./components/sctions/contact-section";
import { Footer } from "./components/layout/footer";

function App() {
    const { initializeTheme } = useTheme();
    const { initializeLanguage } = useLanguage();

    // Initialize theme and language on mount
    useEffect(() => {
        initializeTheme();
        initializeLanguage();
    }, [initializeTheme, initializeLanguage]);

    return (
        <div className="min-h-screen bg-background text-foreground transition-colors duration-200">
            <Navigation />
            <HeroSection />
            <FeaturesSection />
            <ContactSection />
            <Footer />
        </div>
    );
}

export default App;
