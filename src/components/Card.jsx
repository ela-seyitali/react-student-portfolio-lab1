export default function Card({
    title,
    children,
    image,
    imageAlt,
    footer,
    variant = "elevated",
}) {
    const variants = {
        elevated: "bg-dark-surface shadow-lg hover:shadow-2xl border border-white/10 hover:border-primary/30",
        outlined: "bg-dark-surface/50 border-2 border-white/20 hover:border-primary/50",
        filled: "bg-white/5 border border-white/5 hover:bg-white/10",
    };

    return (
        <div className={`rounded-2xl overflow-hidden transition-all duration-500 ${variants[variant]}`}>
            {image && (
                <img
                    src={image}
                    alt={imageAlt || ""}
                    className="w-full h-48 object-cover"
                />
            )}
            <div className="p-6">
                {title && (
                    <h3 className="text-xl font-bold text-white mb-3">
                        {title}
                    </h3>
                )}
                <div className="text-gray-400">
                    {children}
                </div>
            </div>
            {footer && (
                <div className="px-6 py-4 bg-white/5 border-t border-white/10">
                    {footer}
                </div>
            )}
        </div>
    );
}
