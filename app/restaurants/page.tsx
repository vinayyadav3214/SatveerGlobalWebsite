import Hero from "@/components/Hero";
import CTA from "@/components/CTA";
import { Utensils, Star, Clock, Award } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "For Restaurants | Satveer Global",
    description: "Premium ingredients for your kitchen. We supply chefs and restaurant owners with high-quality global products.",
};

export default function RestaurantsPage() {
    return (
        <div className="flex flex-col">
            <Hero
                title="Elevate Your Menu"
                subtitle="Premium ingredients sourced globally for discerning chefs and restaurant owners who demand excellence."
                backgroundImage="/images/hero-restaurant.jpg"
                primaryCta={{ text: "Request Samples", href: "/quote" }}
            />

            <section className="py-20 container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold text-primary mb-4">Why Top Chefs Choose Satveer Global</h2>
                    <p className="text-secondary max-w-2xl mx-auto">
                        Consistency, quality, and freshness are the pillars of a great kitchen. We ensure you get the best ingredients, on time, every time.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    <div className="p-6 bg-white border border-gray-100 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                        <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mb-4">
                            <Star className="text-accent" />
                        </div>
                        <h3 className="font-bold text-lg mb-2">Premium Quality</h3>
                        <p className="text-sm text-gray-600">Hand-picked ingredients that meet strict quality standards.</p>
                    </div>

                    <div className="p-6 bg-white border border-gray-100 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                        <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mb-4">
                            <Clock className="text-accent" />
                        </div>
                        <h3 className="font-bold text-lg mb-2">Reliable Delivery</h3>
                        <p className="text-sm text-gray-600">Just-in-time delivery to keep your kitchen running smoothly.</p>
                    </div>

                    <div className="p-6 bg-white border border-gray-100 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                        <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mb-4">
                            <Utensils className="text-accent" />
                        </div>
                        <h3 className="font-bold text-lg mb-2">Curated Selection</h3>
                        <p className="text-sm text-gray-600">Access to unique global ingredients to differentiate your menu.</p>
                    </div>

                    <div className="p-6 bg-white border border-gray-100 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                        <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mb-4">
                            <Award className="text-accent" />
                        </div>
                        <h3 className="font-bold text-lg mb-2">Certified Fresh</h3>
                        <p className="text-sm text-gray-600">All products come with necessary certifications and origin tracing.</p>
                    </div>
                </div>
            </section>

            <CTA
                title="Ready to Upgrade Your Kitchen?"
                description="Join hundreds of satisfied restaurant partners who trust us with their supply chain."
                primaryAction={{ label: "Get a Quote", href: "/quote" }}
            />
        </div>
    );
}
