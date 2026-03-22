export default function Button({
    children,
    variant = "primary",
    size = "md",
    disabled = false,
    className = "",
    ...props
}) {
    const variants = {
        primary: "bg-primary text-white hover:bg-primary/90 shadow-[0_0_20px_rgba(139,92,246,0.3)] hover:shadow-[0_0_30px_rgba(139,92,246,0.5)]",
        secondary: "bg-secondary text-white hover:bg-secondary/90 shadow-[0_0_20px_rgba(236,72,153,0.3)] hover:shadow-[0_0_30px_rgba(236,72,153,0.5)]",
        danger: "bg-red-600 text-white hover:bg-red-700 shadow-[0_0_20px_rgba(220,38,38,0.3)] hover:shadow-[0_0_30px_rgba(220,38,38,0.5)]",
        ghost: "bg-white/5 text-white hover:bg-white/10 border border-white/10 hover:border-primary/50",
    };

    const sizes = {
        sm: "px-4 py-2 text-sm",
        md: "px-6 py-3 text-base",
        lg: "px-8 py-4 text-lg",
    };

    return (
        <button
            disabled={disabled}
            className={`rounded-full font-bold transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-dark ${variants[variant]} ${sizes[size]} ${disabled ? "opacity-50 cursor-not-allowed" : "hover:scale-105 active:scale-95"} ${className}`}
            {...props}
        >
            {children}
        </button>
    );
}
