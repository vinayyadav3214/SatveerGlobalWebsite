import Hero from "@/components/Hero";
import CTA from "@/components/CTA";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "About Us | Satveer Global",
    description: "Learn about Satveer Global's mission to bridge international markets with integrity, reliability, and excellence.",
};

export default function AboutPage() {
    return (
        <div className="flex flex-col">
            <Hero
                title="About Satveer Global"
                subtitle="Building bridges across oceans. We are dedicated to simplifying global trade for businesses of all sizes."
                backgroundImage="/images/hero-about.jpg"
            />

            <section className="py-20 container mx-auto px-4">
                <div className="max-w-4xl mx-auto space-y-12">
                    <div>
                        <h2 className="text-3xl font-bold text-primary mb-6">Our Company</h2>
                        <p className="text-lg text-secondary leading-relaxed">
                            Satveer Global was founded with a singular vision: to make high-quality international products accessible to local markets.
                            What started as a small trading operation has grown into a comprehensive import-export firm serving clients across the globe.
                            We pride ourselves on our deep industry knowledge, transparent practices, and unwavering commitment to customer satisfaction.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-12">
                        <div className="p-8 bg-muted rounded-lg">
                            <h3 className="text-2xl font-bold text-primary mb-4">Our Mission</h3>
                            <p className="text-secondary">
                                To empower businesses by providing reliable, efficient, and ethical global trade solutions, ensuring that distance is never a barrier to quality.
                            </p>
                        </div>
                        <div className="p-8 bg-muted rounded-lg">
                            <h3 className="text-2xl font-bold text-primary mb-4">Our Vision</h3>
                            <p className="text-secondary">
                                To be the world's most trusted partner in international trade, known for our innovation, integrity, and excellence in service.
                            </p>
                        </div>
                    </div>

                    <div>
                        <h2 className="text-3xl font-bold text-primary mb-6">Core Values</h2>
                        <div className="grid sm:grid-cols-3 gap-8 text-center">
                            <div>
                                <div className="h-16 w-16 bg-primary text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">1</div>
                                <h4 className="font-bold text-lg mb-2">Integrity</h4>
                                <p className="text-sm text-gray-600">We conduct business with honesty and transparency in every transaction.</p>
                            </div>
                            <div>
                                <div className="h-16 w-16 bg-primary text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">2</div>
                                <h4 className="font-bold text-lg mb-2">Quality</h4>
                                <p className="text-sm text-gray-600">We never compromise on the quality of products or our services.</p>
                            </div>
                            <div>
                                <div className="h-16 w-16 bg-primary text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">3</div>
                                <h4 className="font-bold text-lg mb-2">Partnership</h4>
                                <p className="text-sm text-gray-600">We believe in growing together with our clients and suppliers.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <CTA
                title="Partner With Us"
                description="Experience the difference of working with a team that values your success as much as you do."
                primaryAction={{ label: "Contact Us", href: "/contact" }}
            />
        </div>
    );
}
