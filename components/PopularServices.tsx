import Image from "next/image";
import { ArrowRight, ArrowLeft, ArrowRightCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const services = [
    {
        title: "3D ARTIST",
        tags: ["Game Design", "Environment Artist", "3D Modeler", "Texture Artist"],
        image: "/service-3d.png",
        color: "bg-blue-600",
    },
    {
        title: "Videographer",
        tags: ["Documentary Filmmaker", "Video Editor", "Commercial Production"],
        image: "/service-video.png",
        color: "bg-black",
    },
    {
        title: "GRAPHIC DESIGN",
        tags: ["Illustration", "Motion Graphic Design", "User Interface Design", "Print Design"],
        image: "/service-graphic.png",
        color: "bg-black",
    },
    {
        title: "DIGITAL MARKETING",
        tags: ["Affiliate Marketing", "Email Marketing", "Content"],
        image: "/service-marketing.png",
        color: "bg-black",
    },
];

export function PopularServices() {
    return (
        <section className="container px-4 py-12 md:px-6">
            <div className="mb-8 flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">POPULAR SERVICES</h2>
                    <p className="mt-2 text-muted-foreground max-w-[600px]">
                        Freelancing offers a diverse range of popular services, from web development to content writing, catering to various clients' needs.
                    </p>
                </div>
                <div className="hidden gap-2 md:flex">
                    <Button variant="outline" size="icon" className="rounded-full">
                        <ArrowLeft className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="icon" className="rounded-full bg-black text-white hover:bg-black/90 hover:text-white">
                        <ArrowRight className="h-4 w-4" />
                    </Button>
                </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
                {services.map((service, index) => (
                    <Card key={index} className="overflow-hidden border-0 bg-gray-100/50">
                        <CardContent className="p-0">
                            <div className="flex h-full flex-col sm:flex-row">
                                <div className="flex-1 p-6 flex flex-col justify-between">
                                    <div>
                                        <h3 className="mb-4 font-bold uppercase tracking-wider">{service.title}</h3>
                                        <div className="flex flex-wrap gap-2">
                                            {service.tags.map((tag) => (
                                                <span key={tag} className="rounded-full border bg-white/50 px-3 py-1 text-xs font-medium text-muted-foreground">
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="mt-6">
                                        <Button size="icon" className={`rounded-full ${service.color} text-white hover:opacity-90`}>
                                            <ArrowRight className="h-4 w-4" />
                                        </Button>
                                    </div>
                                </div>
                                <div className="relative h-48 w-full sm:h-auto sm:w-1/2">
                                    <Image
                                        src={service.image}
                                        alt={service.title}
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </section>
    );
}
