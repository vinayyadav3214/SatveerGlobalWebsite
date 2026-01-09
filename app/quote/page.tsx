import QuoteForm from "@/components/QuoteForm";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Request a Quote | Satveer Global",
    description: "Get a competitive quote for your bulk import needs. Tell us about your requirements and destination.",
};

export default function QuotePage() {
    return (
        <div className="bg-muted min-h-screen pb-20">
            <div className="bg-primary text-white py-16">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-3xl md:text-5xl font-bold mb-4">Request a Quote</h1>
                    <p className="text-lg text-gray-300 max-w-2xl mx-auto">
                        Please provide detailed information about your requirements so we can offer you the best possible price and logistics solution.
                    </p>
                </div>
            </div>

            <div className="container mx-auto px-4 -mt-8">
                <div className="max-w-4xl mx-auto">
                    <QuoteForm />
                </div>
            </div>
        </div>
    );
}
