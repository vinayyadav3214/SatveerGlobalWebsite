import Hero from "@/components/Hero";
import CTA from "@/components/CTA";
import { CheckCircle } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Services | Satveer Global",
    description: "Comprehensive import/export strategies including global sourcing, freight coordination, compliance, and B2B trade partnerships.",
};

export default function ServicesPage() {
    const services = [
        {
            title: "Global Sourcing",
            description: "We leverage our extensive network to find the best quality products at competitive prices. Our team verifies suppliers to ensure reliability and consistency.",
            benefits: ["Supplier Verification", "Quality Control", "Cost Negotiation", "Market Analysis"]
        },
        {
            title: "Logistics & Freight",
            description: "Seamless door-to-door delivery solutions. We handle complex logistics challenges so you can focus on your core business.",
            benefits: ["Ocean & Air Freight", "Customs Clearance", "Warehousing", "Last-mile Delivery"]
        },
        {
            title: "Regulatory Compliance",
            description: "Navigating international trade laws is complex. Our experts ensure all your shipments meet legal requirements and industry standards.",
            benefits: ["Documentation Handling", "Import/Export Licenses", "Food Safety Standards", "Tariff Classification"]
        },
        {
            title: "B2B Trade Partnerships",
            description: "We build long-term relationships. Whether you are a restaurant chain or a wholesale distributor, we tailor our supply chain to your needs.",
            benefits: ["Volume Pricing", "Regular Supply Schedules", "Dedicated Account Managers", "Credit Terms (Approval Required)"]
        }
    ];

    return (
        <div className="flex flex-col">
            <Hero
                title="World-Class Services"
                subtitle="End-to-end import and export solutions tailored for modern businesses."
                backgroundImage="/images/hero-services.jpg"
                primaryCta={{ text: "Get a Quote", href: "/quote" }}
            />

            <section className="py-20 container mx-auto px-4">
                <div className="grid md:grid-cols-2 gap-16">
                    {services.map((service, index) => (
                        <div key={index} className="flex flex-col gap-4 p-8 bg-white border border-border rounded-lg shadow-sm hover:shadow-md transition-shadow">
                            <h3 className="text-2xl font-bold text-primary">{service.title}</h3>
                            <p className="text-secondary">{service.description}</p>
                            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-4">
                                {service.benefits.map((benefit, i) => (
                                    <li key={i} className="flex items-center gap-2 text-sm text-gray-600">
                                        <CheckCircle size={16} className="text-accent" />
                                        {benefit}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </section>

            <CTA
                title="Need a Custom Solution?"
                description="Our team is ready to design a supply chain strategy that fits your unique business requirements."
                primaryAction={{ label: "Contact Our Experts", href: "/contact" }}
            />
        </div>
    );
}
