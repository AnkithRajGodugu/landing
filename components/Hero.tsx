import Image from "next/image";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function Hero() {
    return (
        <section className="container px-4 py-12 md:px-6 lg:py-24">
            <div className="grid gap-6 lg:grid-cols-[1fr_1.5fr_1fr] lg:gap-12 items-center">
                {/* Left Image */}
                <div className="relative hidden lg:block h-[400px] w-full overflow-hidden rounded-2xl">
                    <Image
                        src="/hero-man.png"
                        alt="Professional man"
                        fill
                        className="object-cover"
                        priority
                    />
                    <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur px-4 py-2 rounded-lg shadow-sm text-xs font-medium">
                        Find Projects
                    </div>
                </div>

                {/* Center Content */}
                <div className="flex flex-col items-center text-center space-y-8">
                    <div className="space-y-4">
                        <div className="inline-block rounded-full bg-blue-50 px-3 py-1 text-sm text-primary font-medium">
                            +2000 Projects
                        </div>
                        <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
                            Connect. Create. Collaborate.
                        </h1>
                        <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                            Join the next generation platform that empowers project creators to bring their visions to life and talented professionals to find meaningful opportunities worldwide.
                        </p>
                    </div>

                    <div className="relative w-full max-w-md">
                        <Input
                            className="h-14 w-full rounded-full border-2 border-input bg-background pl-6 pr-14 text-base shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                            placeholder="Find something..."
                            type="search"
                        />
                        <Button
                            size="icon"
                            className="absolute right-2 top-2 h-10 w-10 rounded-full"
                        >
                            <Search className="h-5 w-5" />
                            <span className="sr-only">Search</span>
                        </Button>
                    </div>
                </div>

                {/* Right Image */}
                <div className="relative hidden lg:block h-[300px] w-full overflow-hidden rounded-2xl translate-y-12">
                    <Image
                        src="/hero-woman.png"
                        alt="Professional woman"
                        fill
                        className="object-cover"
                        priority
                    />
                    <div className="absolute bottom-4 left-4 bg-primary text-white px-4 py-2 rounded-full shadow-sm text-xs font-medium">
                        Find Talent
                    </div>
                </div>
            </div>
        </section>
    );
}
