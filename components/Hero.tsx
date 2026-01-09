import Link from "next/link";

interface HeroProps {
    title: string;
    subtitle: string;
    backgroundImage?: string;
    primaryCta?: { text: string; href: string };
    secondaryCta?: { text: string; href: string };
}

export default function Hero({ title, subtitle, backgroundImage, primaryCta, secondaryCta }: HeroProps) {
    return (
        <div className="relative bg-primary text-white py-24 md:py-32">
            {/* Placeholder for background image logic if implementing images later */}
            {backgroundImage && (
                <div className="absolute inset-0 opacity-20 bg-cover bg-center" style={{ backgroundImage: `url(${backgroundImage})` }}></div>
            )}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-primary/90"></div>

            <div className="container mx-auto px-4 relative z-10 text-center">
                <h1 className="text-4xl md:text-6xl font-extrabold mb-6 tracking-tight">
                    {title}
                </h1>
                <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
                    {subtitle}
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    {primaryCta && (
                        <Link
                            href={primaryCta.href}
                            className="px-8 py-4 bg-accent text-accent-foreground font-bold rounded hover:bg-opacity-90 transition-all"
                        >
                            {primaryCta.text}
                        </Link>
                    )}
                    {secondaryCta && (
                        <Link
                            href={secondaryCta.href}
                            className="px-8 py-4 bg-white/10 backdrop-blur-sm border border-white/20 text-white font-bold rounded hover:bg-white/20 transition-all"
                        >
                            {secondaryCta.text}
                        </Link>
                    )}
                </div>
            </div>
        </div>
    );
}
