"use client";

import Hero from "@/components/Hero";
import { Mail, Phone, MapPin } from "lucide-react";
import { useState } from "react";

export default function ContactPage() {
    const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setStatus("submitting");
        setTimeout(() => {
            setStatus("success");
        }, 1500);
    };

    return (
        <div className="flex flex-col">
            <Hero
                title="Contact Us"
                subtitle="Get in touch with our team. We are here to answer your questions and help your business grow."
                backgroundImage="/images/hero-contact.jpg"
            />

            <section className="py-20 container mx-auto px-4">
                <div className="grid md:grid-cols-2 gap-16">
                    {/* Contact Details */}
                    <div>
                        <h2 className="text-3xl font-bold text-primary mb-8">Get In Touch</h2>
                        <div className="space-y-8">
                            <div className="flex items-start gap-4">
                                <div className="bg-primary/10 p-3 rounded-full">
                                    <MapPin className="text-primary w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg mb-1">Our Office</h3>
                                    <div className="text-secondary">
                                        Satveer Global<br />
                                        4-9-197/B-44/A, H.M.T Nagar<br />
                                        Telangana, 500076<br />
                                        India
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="bg-primary/10 p-3 rounded-full">
                                    <Phone className="text-primary w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg mb-1">Phone Number</h3>
                                    <p className="text-secondary">+1 (812) 131-8455</p>
                                    <p className="text-sm text-gray-500">Mon-Fri 9am-6pm EST</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="bg-primary/10 p-3 rounded-full">
                                    <Mail className="text-primary w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg mb-1">Email Address</h3>
                                    <p className="text-secondary">contact@satveerglobal.com</p>
                                    <p className="text-secondary">support@satveerglobal.com</p>
                                </div>
                            </div>
                        </div>

                        <div className="mt-12 p-6 bg-muted rounded-lg">
                            <h4 className="font-bold mb-2">Looking for a Quote?</h4>
                            <p className="text-sm text-secondary mb-4">
                                For specific product inquiries and pricing, please use our dedicated quote request form.
                            </p>
                            <a href="/quote" className="text-accent font-semibold hover:underline">Request a Quote &rarr;</a>
                        </div>
                    </div>

                    {/* Simple Contact Form */}
                    <div className="bg-white p-8 rounded-lg shadow-sm border border-border">
                        <h2 className="text-2xl font-bold text-primary mb-6">Send a Message</h2>
                        {status === "success" ? (
                            <div className="bg-green-50 text-green-800 p-6 rounded text-center">
                                <h3 className="font-bold text-xl mb-2">Message Sent!</h3>
                                <p>We'll get back to you shortly.</p>
                                <button onClick={() => setStatus("idle")} className="mt-4 text-sm underline">Send another</button>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div>
                                    <label htmlFor="name" className="block text-sm font-medium mb-2 text-secondary">Name</label>
                                    <input type="text" id="name" required className="w-full px-4 py-3 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-accent" placeholder="Your Name" />
                                </div>
                                <div>
                                    <label htmlFor="email" className="block text-sm font-medium mb-2 text-secondary">Email</label>
                                    <input type="email" id="email" required className="w-full px-4 py-3 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-accent" placeholder="you@company.com" />
                                </div>
                                <div>
                                    <label htmlFor="message" className="block text-sm font-medium mb-2 text-secondary">Message</label>
                                    <textarea id="message" required rows={5} className="w-full px-4 py-3 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-accent" placeholder="How can we help?"></textarea>
                                </div>
                                <button
                                    type="submit"
                                    disabled={status === "submitting"}
                                    className="w-full px-6 py-3 bg-primary text-primary-foreground font-bold rounded hover:bg-opacity-90 transition-colors"
                                >
                                    {status === "submitting" ? "Sending..." : "Send Message"}
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            </section>
        </div>
    );
}
