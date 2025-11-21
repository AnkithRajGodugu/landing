import { Laptop } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CTA() {
    return (
        <section className="container px-4 py-12 md:px-6 lg:py-24">
            <div className="flex flex-col items-center text-center space-y-6">
                <Laptop className="h-12 w-12 text-muted-foreground" />
                <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                    Ready to Make Your Film Project a Reality?
                </h2>
                <p className="max-w-[600px] text-muted-foreground">
                    Join thousands of filmmakers and creative professionals who are bringing their visions to life on FilmCrew Connect. Your next big project or career opportunity awaits.
                </p>
                <div className="flex flex-col gap-4 sm:flex-row">
                    <Button className="rounded-md bg-blue-600 px-8 hover:bg-blue-700">
                        Create Your Project
                    </Button>
                    <Button className="rounded-md bg-blue-600 px-8 hover:bg-blue-700">
                        Find Your Project
                    </Button>
                </div>
            </div>
        </section>
    );
}
