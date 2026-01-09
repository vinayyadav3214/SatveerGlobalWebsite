import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface CTAProps {
    title: string;
    description: string;
    primaryAction: { label: string; href: string };
}

export default function CTA({ title, description, primaryAction }: CTAProps) {
    return (
        <section className="bg-muted py-16">
            <div className="container mx-auto px-4 text-center">
                <h2 className="text-3xl font-bold mb-4 text-primary">{title}</h2>
                <p className="text-secondary mb-8 max-w-2xl mx-auto">{description}</p>
                <Link
                    href={primaryAction.href}
                    className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-bold rounded hover:bg-opacity-90 transition-all"
                >
                    {primaryAction.label}
                    <ArrowRight size={20} />
                </Link>
            </div>
        </section>
    );
}
