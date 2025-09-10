import { useState } from "react";
import { Mail, Phone, MapPin, Send, Clock, MessageCircle } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Typography } from "../ui/typography";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { useLanguage } from "../../stores/store";

const contactContent = {
    en: {
        title: "Get in Touch",
        subtitle: "We'd love to hear from you. Send us a message and we'll respond as soon as possible.",
        form: {
            name: "Full Name",
            email: "Email Address",
            phone: "Phone Number",
            subject: "Subject",
            message: "Your Message",
            submit: "Send Message",
            success: "Message sent successfully!",
            error: "Failed to send message. Please try again.",
        },
        info: {
            title: "Contact Information",
            address: "123 Mandi Street, Lahore, Pakistan",
            phone: "+92 300 123 4567",
            email: "info@mandimarketplace.com",
            hours: "Mon - Fri: 9:00 AM - 6:00 PM",
        },
    },
    ur: {
        title: "رابطہ کریں",
        subtitle: "ہم آپ سے سننا پسند کریں گے۔ ہمیں پیغام بھیجیں اور ہم جلد از جلد جواب دیں گے۔",
        form: {
            name: "پورا نام",
            email: "ای میل ایڈریس",
            phone: "فون نمبر",
            subject: "موضوع",
            message: "آپ کا پیغام",
            submit: "پیغام بھیجیں",
            success: "پیغام کامیابی سے بھیج دیا گیا!",
            error: "پیغام بھیجنے میں ناکامی۔ براہ کرم دوبارہ کوشش کریں۔",
        },
        info: {
            title: "رابطے کی معلومات",
            address: "123 منڈی سٹریٹ، لاہور، پاکستان",
            phone: "+92 300 123 4567",
            email: "info@mandimarketplace.com",
            hours: "پیر - جمعہ: صبح 9:00 - شام 6:00",
        },
    },
};

export function ContactSection() {
    const { isEnglish } = useLanguage();
    const content = contactContent[isEnglish ? "en" : "ur"];
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState(null);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate form submission
        try {
            await new Promise((resolve) => setTimeout(resolve, 2000));
            setSubmitStatus("success");
            setFormData({
                name: "",
                email: "",
                phone: "",
                subject: "",
                message: "",
            });
        } catch (error) {
            console.log(error);
            
            setSubmitStatus("error");
        } finally {
            setIsSubmitting(false);
            setTimeout(() => setSubmitStatus(null), 5000);
        }
    };

    return (
        <section id="contact" className="py-20 bg-background">
            <div className="container mx-auto px-4">
                <div className="text-center space-y-4 mb-16">
                    <Typography variant="h2" className="font-bold">
                        {content.title}
                    </Typography>
                    <Typography variant="lead" className="text-muted-foreground max-w-2xl mx-auto">
                        {content.subtitle}
                    </Typography>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Contact Form */}
                    <Card className="p-8">
                        <CardHeader>
                            <CardTitle className="flex items-center space-x-2">
                                <MessageCircle className="h-5 w-5 text-primary" />
                                <span>{isEnglish ? "Send us a Message" : "ہمیں پیغام بھیجیں"}</span>
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <Input
                                        name="name"
                                        label={content.form.name}
                                        value={formData.name}
                                        onChange={handleInputChange}
                                        required
                                        className={isEnglish ? "ltr-input" : "rtl-input"}
                                    />
                                    <Input
                                        name="email"
                                        type="email"
                                        label={content.form.email}
                                        value={formData.email}
                                        onChange={handleInputChange}
                                        required
                                        className={isEnglish ? "ltr-input" : "rtl-input"}
                                    />
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <Input
                                        name="phone"
                                        type="tel"
                                        label={content.form.phone}
                                        value={formData.phone}
                                        onChange={handleInputChange}
                                        className={isEnglish ? "ltr-input" : "rtl-input"}
                                    />
                                    <Input
                                        name="subject"
                                        label={content.form.subject}
                                        value={formData.subject}
                                        onChange={handleInputChange}
                                        required
                                        className={isEnglish ? "ltr-input" : "rtl-input"}
                                    />
                                </div>

                                <div>
                                    <label className="text-sm font-medium text-foreground mb-2 block">
                                        {content.form.message}
                                    </label>
                                    <textarea
                                        name="message"
                                        rows={5}
                                        value={formData.message}
                                        onChange={handleInputChange}
                                        required
                                        className={`w-full rounded-lg border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 transition-all duration-200 ${
                                            isEnglish ? "ltr-input" : "rtl-input"
                                        }`}
                                        placeholder={content.form.message}
                                    />
                                </div>

                                {submitStatus && (
                                    <div
                                        className={`p-3 rounded-lg text-sm ${
                                            submitStatus === "success"
                                                ? "bg-green-50 text-green-700 border border-green-200"
                                                : "bg-red-50 text-red-700 border border-red-200"
                                        }`}
                                    >
                                        {submitStatus === "success" ? content.form.success : content.form.error}
                                    </div>
                                )}

                                <Button
                                    type="submit"
                                    className="w-full"
                                    loading={isSubmitting}
                                    loadingText={isEnglish ? "Sending..." : "بھیجا جا رہا ہے..."}
                                >
                                    <Send className="mr-2 h-4 w-4" />
                                    {content.form.submit}
                                </Button>
                            </form>
                        </CardContent>
                    </Card>

                    {/* Contact Information */}
                    <div className="space-y-8">
                        <Card className="p-8">
                            <CardHeader>
                                <CardTitle className="flex items-center space-x-2">
                                    <MapPin className="h-5 w-5 text-primary" />
                                    <span>{content.info.title}</span>
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div className="flex items-start space-x-4">
                                    <div className="p-2 rounded-lg bg-primary/10">
                                        <MapPin className="h-5 w-5 text-primary" />
                                    </div>
                                    <div>
                                        <Typography variant="body-2" className="font-medium">
                                            {isEnglish ? "Address" : "پتہ"}
                                        </Typography>
                                        <Typography variant="small" className="text-muted-foreground">
                                            {content.info.address}
                                        </Typography>
                                    </div>
                                </div>

                                <div className="flex items-start space-x-4">
                                    <div className="p-2 rounded-lg bg-primary/10">
                                        <Phone className="h-5 w-5 text-primary" />
                                    </div>
                                    <div>
                                        <Typography variant="body-2" className="font-medium">
                                            {isEnglish ? "Phone" : "فون"}
                                        </Typography>
                                        <Typography variant="small" className="text-muted-foreground">
                                            {content.info.phone}
                                        </Typography>
                                    </div>
                                </div>

                                <div className="flex items-start space-x-4">
                                    <div className="p-2 rounded-lg bg-primary/10">
                                        <Mail className="h-5 w-5 text-primary" />
                                    </div>
                                    <div>
                                        <Typography variant="body-2" className="font-medium">
                                            {isEnglish ? "Email" : "ای میل"}
                                        </Typography>
                                        <Typography variant="small" className="text-muted-foreground">
                                            {content.info.email}
                                        </Typography>
                                    </div>
                                </div>

                                <div className="flex items-start space-x-4">
                                    <div className="p-2 rounded-lg bg-primary/10">
                                        <Clock className="h-5 w-5 text-primary" />
                                    </div>
                                    <div>
                                        <Typography variant="body-2" className="font-medium">
                                            {isEnglish ? "Business Hours" : "کاروباری اوقات"}
                                        </Typography>
                                        <Typography variant="small" className="text-muted-foreground">
                                            {content.info.hours}
                                        </Typography>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Map Placeholder */}
                        <Card className="p-8">
                            <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
                                <div className="text-center space-y-2">
                                    <MapPin className="h-8 w-8 text-muted-foreground mx-auto" />
                                    <Typography variant="small" className="text-muted-foreground">
                                        {isEnglish ? "Interactive Map Coming Soon" : "انٹرایکٹو نقشہ جلد آرہا ہے"}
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
