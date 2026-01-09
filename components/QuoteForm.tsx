"use client";

import { useState } from "react";

export default function QuoteForm() {
    const [formData, setFormData] = useState({
        name: "",
        company: "",
        email: "",
        phone: "",
        productName: "",
        quantity: "",
        country: "",
        message: "",
    });
    const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus("submitting");
        // Simulate submission - in a real app this would go to an API route (e.g. useFormStatus or fetch)
        setTimeout(() => {
            setStatus("success");
        }, 1500);
    };

    if (status === "success") {
        return (
            <div className="bg-green-50 text-green-800 p-8 rounded-lg text-center">
                <h3 className="text-2xl font-bold mb-4">Request Received!</h3>
                <p>Thank you for your interest. Our team will review your requirements and get back to you within 24 hours.</p>
                <button
                    onClick={() => setStatus("idle")}
                    className="mt-6 px-6 py-2 bg-green-600 text-white rounded hover:bg-green-700"
                >
                    Submit New Request
                </button>
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-md border border-border">
            <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                    <label htmlFor="name" className="block text-sm font-medium mb-2 text-secondary">Full Name *</label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                        placeholder="John Doe"
                    />
                </div>
                <div>
                    <label htmlFor="company" className="block text-sm font-medium mb-2 text-secondary">Company Name *</label>
                    <input
                        type="text"
                        id="company"
                        name="company"
                        required
                        value={formData.company}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                        placeholder="Business Corp LLC"
                    />
                </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                    <label htmlFor="email" className="block text-sm font-medium mb-2 text-secondary">Email Address *</label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                        placeholder="john@company.com"
                    />
                </div>
                <div>
                    <label htmlFor="phone" className="block text-sm font-medium mb-2 text-secondary">Phone Number</label>
                    <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                        placeholder="+1 (555) 000-0000"
                    />
                </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                    <label htmlFor="productName" className="block text-sm font-medium mb-2 text-secondary">Product Name / Commodity</label>
                    <input
                        type="text"
                        id="productName"
                        name="productName"
                        value={formData.productName}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                        placeholder="e.g. Basmati Rice, Spices"
                    />
                </div>
                <div>
                    <label htmlFor="quantity" className="block text-sm font-medium mb-2 text-secondary">Quantity / Volume</label>
                    <input
                        type="text"
                        id="quantity"
                        name="quantity"
                        value={formData.quantity}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                        placeholder="e.g. 1 Container (20ft)"
                    />
                </div>
            </div>

            <div className="mb-6">
                <label htmlFor="country" className="block text-sm font-medium mb-2 text-secondary">Destination Country *</label>
                <input
                    type="text"
                    id="country"
                    name="country"
                    required
                    value={formData.country}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                    placeholder="e.g. United Kingdom"
                />
            </div>

            <div className="mb-6">
                <label htmlFor="message" className="block text-sm font-medium mb-2 text-secondary">Additional Message</label>
                <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                    placeholder="Any specific requirements or questions..."
                ></textarea>
            </div>

            <button
                type="submit"
                disabled={status === "submitting"}
                className="w-full px-6 py-4 bg-primary text-primary-foreground font-bold rounded hover:bg-opacity-90 transition-colors disabled:opacity-50"
            >
                {status === "submitting" ? "Sending Request..." : "Submit Quote Request"}
            </button>
        </form>
    );
}
