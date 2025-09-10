import { Truck, Shield, Clock, Heart } from "lucide-react";
import { Typography } from "../ui/typography";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { useLanguage } from "../../stores/store";

const featuresContent = {
    en: {
        title: "Why Choose Our Marketplace?",
        subtitle: "We're committed to bringing you the best fresh produce experience",
        features: [
            {
                icon: Truck,
                title: "Fast Delivery",
                description: "Get your fresh produce delivered within 24 hours of ordering",
            },
            {
                icon: Shield,
                title: "Quality Guaranteed",
                description: "All products are carefully selected and quality-checked before delivery",
            },
            {
                icon: Clock,
                title: "24/7 Support",
                description: "Our customer support team is available round the clock to help you",
            },
            {
                icon: Heart,
                title: "Supporting Farmers",
                description: "Every purchase directly supports local farmers and their families",
            },
        ],
    },
    ur: {
        title: "ہماری مارکیٹ پلیس کیوں منتخب کریں؟",
        subtitle: "ہم آپ کو بہترین تازہ پیداوار کا تجربہ فراہم کرنے کے لیے پرعزم ہیں",
        features: [
            {
                icon: Truck,
                title: "تیز ڈیلیوری",
                description: "آرڈر کرنے کے 24 گھنٹے کے اندر اپنی تازہ پیداوار حاصل کریں",
            },
            {
                icon: Shield,
                title: "معیار کی ضمانت",
                description: "تمام مصنوعات کو ڈیلیوری سے پہلے احتیاط سے منتخب اور معیار کی جانچ کی جاتی ہے",
            },
            {
                icon: Clock,
                title: "24/7 سپورٹ",
                description: "ہماری کسٹمر سپورٹ ٹیم آپ کی مدد کے لیے ہر وقت دستیاب ہے",
            },
            {
                icon: Heart,
                title: "کسانوں کی مدد",
                description: "ہر خریداری براہ راست مقامی کسانوں اور ان کے خاندانوں کی مدد کرتی ہے",
            },
        ],
    },
};

export function FeaturesSection() {
    const { isEnglish } = useLanguage();
    const content = featuresContent[isEnglish ? "en" : "ur"];

    return (
        <section id="about" className="py-20 bg-muted/30">
            <div className="container mx-auto px-4">
                <div className="text-center space-y-4 mb-16">
                    <Typography variant="h2" className="font-bold">
                        {content.title}
                    </Typography>
                    <Typography variant="lead" className="text-muted-foreground max-w-2xl mx-auto">
                        {content.subtitle}
                    </Typography>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {content.features.map((feature, index) => (
                        <Card key={index} className="text-center hover:shadow-lg transition-shadow duration-300">
                            <CardHeader>
                                <div className="flex justify-center mb-4">
                                    <div className="p-3 rounded-xl bg-primary/10">
                                        <feature.icon className="h-6 w-6 text-primary" />
                                    </div>
                                </div>
                                <CardTitle className="text-lg">{feature.title}</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <Typography variant="small" className="text-muted-foreground">
                                    {feature.description}
                                </Typography>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}
