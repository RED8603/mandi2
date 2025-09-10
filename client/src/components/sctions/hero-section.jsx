import { ArrowRight, ShoppingCart, Users, TrendingUp } from "lucide-react";
import { Button } from "../ui/button";
import { Typography } from "../ui/typography";
import { Card } from "../ui/card";
import { useLanguage } from "../../stores/store";

const heroContent = {
    en: {
        title: "Fresh Produce, Direct from Farm to Your Table",
        subtitle: "Connecting local farmers with urban consumers through our innovative marketplace platform",
        description:
            "Experience the freshest fruits and vegetables from Pakistan's finest mandis. Quality guaranteed, delivered to your doorstep.",
        cta: "Start Shopping",
        stats: [
            { label: "Active Farmers", value: "500+", icon: Users },
            { label: "Products", value: "1000+", icon: ShoppingCart },
            { label: "Happy Customers", value: "10K+", icon: TrendingUp },
        ],
    },
    ur: {
        title: "تازہ پیداوار، کھیت سے آپ کے دسترخوان تک",
        subtitle: "ہماری جدید مارکیٹ پلیس پلیٹ فارم کے ذریعے مقامی کسانوں کو شہری صارفین سے جوڑنا",
        description:
            "پاکستان کے بہترین منڈیوں سے تازہ ترین پھل اور سبزیوں کا تجربہ کریں۔ معیار کی ضمانت، آپ کے دروازے تک ڈیلیوری۔",
        cta: "خریداری شروع کریں",
        stats: [
            { label: "فعال کسان", value: "500+", icon: Users },
            { label: "مصنوعات", value: "1000+", icon: ShoppingCart },
            { label: "خوش صارفین", value: "10K+", icon: TrendingUp },
        ],
    },
};

export function HeroSection() {
    const { isEnglish } = useLanguage();
    const content = heroContent[isEnglish ? "en" : "ur"];

    return (
        <section id="home" className="relative py-20 lg:py-32 overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/10" />
            <div
                className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg"
                width="60"
                height="60"
                viewBox="0 0 60 60"
                xmlns="http://www.w3.org/2000/svg%3E%3Cg"
                fill="none"
                fill-rule="evenodd"
                fill-opacity="0.05"
                cx="30"
                cy="30"
                r="2"
                opacity="40"
            />

            <div className="container mx-auto px-4 relative">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Content */}
                    <div className="space-y-8">
                        <div className="space-y-4">
                            <Typography variant="h1" className="font-bold leading-tight" as="h1">
                                {content.title}
                            </Typography>
                            <Typography variant="lead" className="text-muted-foreground max-w-lg">
                                {content.subtitle}
                            </Typography>
                            <Typography variant="body-1" className="text-muted-foreground max-w-md">
                                {content.description}
                            </Typography>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <Button size="lg" className="group">
                                {content.cta}
                                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                            </Button>
                            <Button variant="outline" size="lg">
                                {isEnglish ? "Learn More" : "مزید جانیں"}
                            </Button>
                        </div>

                        {/* Stats */}
                        <div className="grid grid-cols-3 gap-6 pt-8">
                            {content.stats.map((stat, index) => (
                                <div key={index} className="text-center">
                                    <div className="flex justify-center mb-2">
                                        <div className="p-2 rounded-lg bg-primary/10">
                                            <stat.icon className="h-5 w-5 text-primary" />
                                        </div>
                                    </div>
                                    <Typography variant="h4" className="font-bold text-primary">
                                        {stat.value}
                                    </Typography>
                                    <Typography variant="small" className="text-muted-foreground">
                                        {stat.label}
                                    </Typography>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Hero Image/Visual */}
                    <div className="relative">
                        <Card className="p-8 bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
                            <div className="space-y-6">
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="aspect-square bg-gradient-to-br from-green-400 to-green-600 rounded-xl flex items-center justify-center">
                                        <span className="text-4xl">🍅</span>
                                    </div>
                                    <div className="aspect-square bg-gradient-to-br from-orange-400 to-orange-600 rounded-xl flex items-center justify-center">
                                        <span className="text-4xl">🥕</span>
                                    </div>
                                    <div className="aspect-square bg-gradient-to-br from-red-400 to-red-600 rounded-xl flex items-center justify-center">
                                        <span className="text-4xl">🍎</span>
                                    </div>
                                    <div className="aspect-square bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-xl flex items-center justify-center">
                                        <span className="text-4xl">🍌</span>
                                    </div>
                                </div>
                                <div className="text-center">
                                    <Typography variant="h6" className="font-semibold">
                                        {isEnglish ? "Fresh & Organic" : "تازہ اور نامیاتی"}
                                    </Typography>
                                    <Typography variant="small" className="text-muted-foreground">
                                        {isEnglish ? "Direct from local farms" : "براہ راست مقامی کھیتوں سے"}
                                    </Typography>
                                </div>
                            </div>
                        </Card>
                    </div>
                </div>
            </div>
        </section>
    );
}
