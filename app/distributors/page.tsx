import Hero from "@/components/Hero";
import CTA from "@/components/CTA";
import { Container, TrendingUp, ShieldCheck, Globe } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "For Distributors | Satveer Global",
    description: "Bulk sourcing solutions for wholesalers and distributors. Competitive pricing and reliable long-term supply partnerships.",
};

export default function DistributorsPage() {
    return (
        <div className="flex flex-col">
            <Hero
                title="Scale Your Distribution Business"
                subtitle="Reliable bulk sourcing at competitive rates for wholesalers and distributors worldwide."
                backgroundImage="/images/hero-distributor.jpg"
                primaryCta={{ text: "Partner With Us", href: "/contact" }}
                secondaryCta={{ text: "View Products", href: "/services" }}
            />

            <section className="py-20 container mx-auto px-4">
                <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
                    <div>
                        <h2 className="text-3xl font-bold text-primary mb-6">Designed for High Volume</h2>
                        <p className="text-secondary text-lg mb-6">
                            We understand the thin margins and high stakes of the distribution business.
                            Our logistics network is optimized for full container loads (FCL) and high-volume consistency.
                        </p>
                        <ul className="space-y-4">
                            <li className="flex items-center gap-3">
                                <Container className="text-accent" />
                                <span className="font-medium">FCL & LCL Shipping Options</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <TrendingUp className="text-accent" />
                                <span className="font-medium">Market-Leading Volume Pricing</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <ShieldCheck className="text-accent" />
                                <span className="font-medium">Quality Guarantee Contracts</span>
                            </li>
                        </ul>
                    </div>
                    <div className="bg-muted h-[400px] rounded-lg flex items-center justify-center">
                        {/* Placeholder for an image of a warehouse or container ship */}
                        <div className="text-center text-gray-400">
                            <Globe size={64} className="mx-auto mb-4 opacity-50" />
                            <p>Global Logistics Network</p>
                        </div>
                    </div>
                </div>

                <div className="bg-primary text-white p-12 rounded-2xl relative overflow-hidden">
                    <div className="relative z-10 text-center max-w-3xl mx-auto">
                        <h2 className="text-3xl font-bold mb-6">Long-Term Partnership Benefits</h2>
                        <p className="text-xl text-gray-300 mb-8">
                            We don't just sell products; we build supply chains that help your business grow.
                        </p>
                        <div className="grid sm:grid-cols-3 gap-8 text-left">
                            <div>
                                <h4 className="font-bold text-lg text-accent mb-2">Priority Allocation</h4>
                                <p className="text-sm text-gray-400">Get first access to new harvests and limited-stock premium items.</p>
                            </div>
                            <div>
                                <h4 className="font-bold text-lg text-accent mb-2">Flexible Terms</h4>
                                <p className="text-sm text-gray-400">Credit terms available for qualified partners after initial verification.</p>
                            </div>
                            <div>
                                <h4 className="font-bold text-lg text-accent mb-2">Private Labeling</h4>
                                <p className="text-sm text-gray-400">Custom packaging and branding options for your market.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <CTA
                title="Become a Distributor"
                description="Let's discuss how we can support your inventory needs."
                primaryAction={{ label: "Contact Sales", href: "/contact" }}
            />
        </div>
    );
}
