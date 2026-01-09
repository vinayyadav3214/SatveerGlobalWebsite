import Hero from "@/components/Hero";
import CTA from "@/components/CTA";
import Link from "next/link";
import Image from "next/image";

export default function Home() {
    return (
        <div className="flex flex-col gap-16 pb-16">
            {/* corporate hero section */}
            <Hero
                title="Connecting Markets, Delivering Excellence"
                subtitle="Your trusted partner in global import and export solutions. We bridge the gap between premium suppliers and international markets with reliability and precision."
                backgroundImage="/images/hero-home.jpg"
                primaryCta={{ text: "Request a Quote", href: "/quote" }}
                secondaryCta={{ text: "Our Services", href: "/services" }}
            />

            {/* Value Proposition */}
            <section className="container mx-auto px-4">
                <div className="grid md:grid-cols-3 gap-8 text-center">
                    <div className="p-6 bg-muted rounded-lg shadow-sm">
                        <h3 className="text-xl font-bold mb-3 text-primary">Global Sourcing</h3>
                        <p className="text-secondary">Access a vast network of verified suppliers and premium products from around the world.</p>
                    </div>
                    <div className="p-6 bg-muted rounded-lg shadow-sm">
                        <h3 className="text-xl font-bold mb-3 text-primary">Seamless Logistics</h3>
                        <p className="text-secondary">End-to-end freight coordination ensuring your goods arrive safely and on time.</p>
                    </div>
                    <div className="p-6 bg-muted rounded-lg shadow-sm">
                        <h3 className="text-xl font-bold mb-3 text-primary">Compliance Mastery</h3>
                        <p className="text-secondary">Navigating complex international trade regulations so you don't have to.</p>
                    </div>
                </div>
            </section>

            {/* Trust Messaging */}
            <section className="bg-primary text-primary-foreground py-16">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-3xl font-bold mb-6">Why Choose Satveer Global?</h2>
                    <p className="text-lg max-w-2xl mx-auto mb-8 text-gray-300">
                        With years of expertise and a commitment to integrity, we build lasting partnerships that drive growth for businesses worldwide.
                    </p>
                    <div className="flex justify-center gap-4">
                        <Link href="/about" className="px-6 py-3 bg-accent text-accent-foreground font-semibold rounded hover:bg-opacity-90 transition-colors">
                            Learn More About Us
                        </Link>
                    </div>
                </div>
            </section>

            {/* Call to Action */}
            <CTA
                title="Ready to Expand Your Business?"
                description="Get in touch today to discuss your import/export needs or request a competitive quote."
                primaryAction={{ label: "Contact Us", href: "/contact" }}
            />
        </div>
    );
}
