import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";

export function WhyChooseUs() {
    return (
        <section className="container px-4 py-12 md:px-6 lg:py-24">
            <div className="rounded-3xl border-2 border-dashed border-blue-300 bg-blue-50/50 p-8 md:p-12 lg:p-16">
                <div className="grid gap-12 lg:grid-cols-2 lg:gap-24">
                    <div className="space-y-4">
                        <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
                            Why Choose us?
                        </h2>
                        <p className="text-lg text-muted-foreground">
                            I spent the last decade experiencing what it takes to grow businesses.
                        </p>
                    </div>

                    <div className="w-full">
                        <Accordion type="single" collapsible className="w-full" defaultValue="item-1">
                            <AccordionItem value="item-1" className="border-b-black/10">
                                <AccordionTrigger className="text-xl font-medium hover:no-underline">
                                    Product & Marketing Experience
                                </AccordionTrigger>
                                <AccordionContent className="text-muted-foreground">
                                    Extensive experience in building and marketing products that users love.
                                </AccordionContent>
                            </AccordionItem>
                            <AccordionItem value="item-2" className="border-b-black/10">
                                <AccordionTrigger className="text-xl font-medium hover:no-underline">
                                    Deep Customer Empathy
                                </AccordionTrigger>
                                <AccordionContent className="text-muted-foreground">
                                    Understanding customer needs and pain points to deliver real value.
                                </AccordionContent>
                            </AccordionItem>
                            <AccordionItem value="item-3" className="border-b-black/10">
                                <AccordionTrigger className="text-xl font-medium hover:no-underline">
                                    Prioritization & Execution
                                </AccordionTrigger>
                                <AccordionContent className="text-muted-foreground">
                                    Prioritize what truly matters, cutting through the noise to drive business outcomes and scale with effective processes.
                                </AccordionContent>
                            </AccordionItem>
                            <AccordionItem value="item-4" className="border-b-0">
                                <AccordionTrigger className="text-xl font-medium hover:no-underline">
                                    Industry Category Breadth
                                </AccordionTrigger>
                                <AccordionContent className="text-muted-foreground">
                                    Experience across various industries and verticals.
                                </AccordionContent>
                            </AccordionItem>
                        </Accordion>
                    </div>
                </div>
            </div>
        </section>
    );
}
