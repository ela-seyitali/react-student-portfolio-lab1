export default function Alert({
    children,
    variant = "info",
    title,
    dismissible = false,
    onDismiss,
}) {
    const variants = {
        info: "bg-blue-500/10 border-blue-500 text-blue-200",
        success: "bg-green-500/10 border-green-500 text-green-200",
        warning: "bg-amber-500/10 border-amber-500 text-amber-200",
        error: "bg-red-500/10 border-red-500 text-red-200",
    };

    return (
        <div
            role="alert"
            className={`border-l-4 rounded-r-xl p-4 backdrop-blur-sm ${variants[variant]}`}
        >
            <div className="flex justify-between items-start">
                <div className="flex-1">
                    {title && (
                        <p className="font-bold mb-1 text-white">
                            {title}
                        </p>
                    )}
                    <p className="text-sm">{children}</p>
                </div>
                {dismissible && (
                    <button
                        onClick={onDismiss}
                        className="ml-4 opacity-60 hover:opacity-100 transition-opacity text-white"
                        aria-label="Kapat"
                    >
                        ✕
                    </button>
                )}
            </div>
        </div>
    );
}
