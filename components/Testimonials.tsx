import Image from "next/image";
import { Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const testimonials = [
    {
        name: "Fahim Rahman",
        role: "Business Owner",
        image: "/avatar-1.png",
        content: "I recently hired a business coach and was highly impressed with their support and expertise.",
        stars: 5,
    },
    {
        name: "Jay Rutherford",
        role: "Entrepreneur",
        image: "/hero-man.png", // Reusing hero image as avatar
        content: "I highly recommend a business coach for anyone starting or growing their business. They offered invaluable guidance and support to me.",
        stars: 5,
    },
    {
        name: "Sarah Andrews",
        role: "Marketing Director",
        image: "/hero-woman.png", // Reusing hero image as avatar
        content: "I hesitated to invest in consulting services initially, but working with a business coach turned out to be one of my best decisions ever.",
        stars: 5,
    },
];

export function Testimonials() {
    return (
        <section className="bg-[#0a1a7a] px-4 py-12 md:px-6 lg:py-24">
            <div className="container">
                <div className="grid gap-6 md:grid-cols-3">
                    {testimonials.map((testimonial, index) => (
                        <Card key={index} className="border-0 bg-white p-6">
                            <CardContent className="p-0 space-y-4">
                                <div className="flex items-center gap-4">
                                    <Avatar className="h-12 w-12">
                                        <AvatarImage src={testimonial.image} alt={testimonial.name} className="object-cover" />
                                        <AvatarFallback>{testimonial.name[0]}</AvatarFallback>
                                    </Avatar>
                                    <div>
                                        <h3 className="font-bold">{testimonial.name}</h3>
                                        <div className="flex text-yellow-400">
                                            {[...Array(testimonial.stars)].map((_, i) => (
                                                <Star key={i} className="h-3 w-3 fill-current" />
                                            ))}
                                        </div>
                                    </div>
                                    <span className="ml-auto text-xs text-muted-foreground">2d ago</span>
                                </div>
                                <p className="text-sm text-muted-foreground">
                                    {testimonial.content}
                                </p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
                <div className="mt-12 flex justify-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-white/50" />
                    <div className="h-2 w-2 rounded-full bg-white" />
                    <div className="h-2 w-2 rounded-full bg-white/50" />
                    <div className="h-2 w-2 rounded-full bg-white/50" />
                </div>
            </div>
        </section>
    );
}
