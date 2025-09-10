import { Apple, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";
import { Typography } from "../ui/typography";
import { Button } from "../ui/button";
import { useLanguage } from "../../stores/store";

const footerContent = {
    en: {
        company: {
            name: "Mandi Marketplace",
            description:
                "Connecting local farmers with urban consumers through our innovative marketplace platform. Fresh produce, quality guaranteed.",
            urdu: "سبزی و فروٹ منڈی",
        },
        links: {
            company: {
                title: "Company",
                items: [
                    { label: "About Us", href: "#about" },
                    { label: "Our Mission", href: "#mission" },
                    { label: "Careers", href: "#careers" },
                    { label: "Press", href: "#press" },
                ],
            },
            services: {
                title: "Services",
                items: [
                    { label: "Fresh Produce", href: "#produce" },
                    { label: "Delivery", href: "#delivery" },
                    { label: "Quality Check", href: "#quality" },
                    { label: "Support", href: "#support" },
                ],
            },
            support: {
                title: "Support",
                items: [
                    { label: "Help Center", href: "#help" },
                    { label: "Contact Us", href: "#contact" },
                    { label: "FAQ", href: "#faq" },
                    { label: "Shipping Info", href: "#shipping" },
                ],
            },
            legal: {
                title: "Legal",
                items: [
                    { label: "Privacy Policy", href: "#privacy" },
                    { label: "Terms of Service", href: "#terms" },
                    { label: "Cookie Policy", href: "#cookies" },
                    { label: "Refund Policy", href: "#refund" },
                ],
            },
        },
        contact: {
            address: "123 Mandi Street, Lahore, Pakistan",
            phone: "+92 300 123 4567",
            email: "info@mandimarketplace.com",
        },
        social: {
            title: "Follow Us",
            platforms: [
                { name: "Facebook", icon: Facebook, href: "#" },
                { name: "Twitter", icon: Twitter, href: "#" },
                { name: "Instagram", icon: Instagram, href: "#" },
                { name: "LinkedIn", icon: Linkedin, href: "#" },
            ],
        },
        newsletter: {
            title: "Stay Updated",
            description: "Subscribe to our newsletter for the latest updates and offers",
            placeholder: "Enter your email",
            button: "Subscribe",
        },
        copyright: "© 2024 Mandi Marketplace. All rights reserved.",
    },
    ur: {
        company: {
            name: "منڈی مارکیٹ پلیس",
            description:
                "ہماری جدید مارکیٹ پلیس پلیٹ فارم کے ذریعے مقامی کسانوں کو شہری صارفین سے جوڑنا۔ تازہ پیداوار، معیار کی ضمانت۔",
            urdu: "سبزی و فروٹ منڈی",
        },
        links: {
            company: {
                title: "کمپنی",
                items: [
                    { label: "ہمارے بارے میں", href: "#about" },
                    { label: "ہمارا مشن", href: "#mission" },
                    { label: "کیریئر", href: "#careers" },
                    { label: "پریس", href: "#press" },
                ],
            },
            services: {
                title: "خدمات",
                items: [
                    { label: "تازہ پیداوار", href: "#produce" },
                    { label: "ڈیلیوری", href: "#delivery" },
                    { label: "معیار کی جانچ", href: "#quality" },
                    { label: "سپورٹ", href: "#support" },
                ],
            },
            support: {
                title: "سپورٹ",
                items: [
                    { label: "ہیلپ سینٹر", href: "#help" },
                    { label: "رابطہ کریں", href: "#contact" },
                    { label: "سوالات", href: "#faq" },
                    { label: "شپنگ کی معلومات", href: "#shipping" },
                ],
            },
            legal: {
                title: "قانونی",
                items: [
                    { label: "پرائیویسی پالیسی", href: "#privacy" },
                    { label: "سروس کی شرائط", href: "#terms" },
                    { label: "کوکی پالیسی", href: "#cookies" },
                    { label: "واپسی کی پالیسی", href: "#refund" },
                ],
            },
        },
        contact: {
            address: "123 منڈی سٹریٹ، لاہور، پاکستان",
            phone: "+92 300 123 4567",
            email: "info@mandimarketplace.com",
        },
        social: {
            title: "ہمیں فالو کریں",
            platforms: [
                { name: "Facebook", icon: Facebook, href: "#" },
                { name: "Twitter", icon: Twitter, href: "#" },
                { name: "Instagram", icon: Instagram, href: "#" },
                { name: "LinkedIn", icon: Linkedin, href: "#" },
            ],
        },
        newsletter: {
            title: "اپڈیٹ رہیں",
            description: "تازہ ترین اپڈیٹس اور آفرز کے لیے ہمارے نیوز لیٹر کو سبسکرائب کریں",
            placeholder: "اپنا ای میل درج کریں",
            button: "سبسکرائب کریں",
        },
        copyright: "© 2024 منڈی مارکیٹ پلیس۔ تمام حقوق محفوظ ہیں۔",
    },
};

export function Footer() {
    const { isEnglish } = useLanguage();
    const content = footerContent[isEnglish ? "en" : "ur"];

    return (
        <footer className="bg-muted/50 border-t border-border">
            <div className="container mx-auto px-4">
                {/* Main Footer Content */}
                <div className="py-16">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
                        {/* Company Info */}
                        <div className="lg:col-span-2 space-y-4">
                            <div className="flex items-center space-x-3">
                                <div className="p-2 rounded-lg bg-primary/10">
                                    <Apple className="h-6 w-6 text-primary" />
                                </div>
                                <div>
                                    <Typography variant="h6" className="font-bold">
                                        {content.company.name}
                                    </Typography>
                                    <Typography variant="small" className="text-muted-foreground urdu-text">
                                        {content.company.urdu}
                                    </Typography>
                                </div>
                            </div>
                            <Typography variant="small" className="text-muted-foreground max-w-sm">
                                {content.company.description}
                            </Typography>

                            {/* Contact Info */}
                            <div className="space-y-2">
                                <div className="flex items-center space-x-2">
                                    <MapPin className="h-4 w-4 text-muted-foreground" />
                                    <Typography variant="small" className="text-muted-foreground">
                                        {content.contact.address}
                                    </Typography>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <Phone className="h-4 w-4 text-muted-foreground" />
                                    <Typography variant="small" className="text-muted-foreground">
                                        {content.contact.phone}
                                    </Typography>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <Mail className="h-4 w-4 text-muted-foreground" />
                                    <Typography variant="small" className="text-muted-foreground">
                                        {content.contact.email}
                                    </Typography>
                                </div>
                            </div>
                        </div>

                        {/* Company Links */}
                        <div className="space-y-4">
                            <Typography variant="h6" className="font-semibold">
                                {content.links.company.title}
                            </Typography>
                            <ul className="space-y-2">
                                {content.links.company.items.map((item, index) => (
                                    <li key={index}>
                                        <a
                                            href={item.href}
                                            className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200"
                                        >
                                            {item.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Services Links */}
                        <div className="space-y-4">
                            <Typography variant="h6" className="font-semibold">
                                {content.links.services.title}
                            </Typography>
                            <ul className="space-y-2">
                                {content.links.services.items.map((item, index) => (
                                    <li key={index}>
                                        <a
                                            href={item.href}
                                            className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200"
                                        >
                                            {item.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Support Links */}
                        <div className="space-y-4">
                            <Typography variant="h6" className="font-semibold">
                                {content.links.support.title}
                            </Typography>
                            <ul className="space-y-2">
                                {content.links.support.items.map((item, index) => (
                                    <li key={index}>
                                        <a
                                            href={item.href}
                                            className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200"
                                        >
                                            {item.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Legal Links */}
                        <div className="space-y-4">
                            <Typography variant="h6" className="font-semibold">
                                {content.links.legal.title}
                            </Typography>
                            <ul className="space-y-2">
                                {content.links.legal.items.map((item, index) => (
                                    <li key={index}>
                                        <a
                                            href={item.href}
                                            className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200"
                                        >
                                            {item.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    {/* Newsletter & Social */}
                    <div className="mt-12 pt-8 border-t border-border">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                            {/* Newsletter */}
                            <div className="space-y-4">
                                <Typography variant="h6" className="font-semibold">
                                    {content.newsletter.title}
                                </Typography>
                                <Typography variant="small" className="text-muted-foreground">
                                    {content.newsletter.description}
                                </Typography>
                                <div className="flex flex-col sm:flex-row gap-2">
                                    <input
                                        type="email"
                                        placeholder={content.newsletter.placeholder}
                                        className="flex-1 px-3 py-2 rounded-lg border border-input bg-background text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
                                    />
                                    <Button size="sm">{content.newsletter.button}</Button>
                                </div>
                            </div>

                            {/* Social Media */}
                            <div className="space-y-4">
                                <Typography variant="h6" className="font-semibold">
                                    {content.social.title}
                                </Typography>
                                <div className="flex space-x-4">
                                    {content.social.platforms.map((platform, index) => (
                                        <a
                                            key={index}
                                            href={platform.href}
                                            className="p-2 rounded-lg bg-muted hover:bg-muted/80 transition-colors duration-200"
                                            aria-label={platform.name}
                                        >
                                            <platform.icon className="h-5 w-5 text-muted-foreground hover:text-foreground" />
                                        </a>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="py-6 border-t border-border">
                    <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
                        <Typography variant="small" className="text-muted-foreground">
                            {content.copyright}
                        </Typography>
                        <div className="flex items-center space-x-6">
                            <a
                                href="#privacy"
                                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                            >
                                {isEnglish ? "Privacy" : "پرائیویسی"}
                            </a>
                            <a
                                href="#terms"
                                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                            >
                                {isEnglish ? "Terms" : "شرائط"}
                            </a>
                            <a
                                href="#cookies"
                                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                            >
                                {isEnglish ? "Cookies" : "کوکیز"}
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
