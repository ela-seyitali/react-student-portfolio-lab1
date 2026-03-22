export default function Input({
    label,
    type = "text",
    error,
    helpText,
    id,
    ...props
}) {
    return (
        <div className="space-y-2">
            {label && (
                <label
                    htmlFor={id}
                    className="block text-xs font-bold text-gray-400 uppercase tracking-widest"
                >
                    {label}
                </label>
            )}
            <input
                id={id}
                type={type}
                className={`w-full px-4 py-3 rounded-xl bg-white/5 border transition-all focus:outline-none focus:ring-2 text-white placeholder:text-gray-600 ${error
                        ? "border-red-500/50 focus:ring-red-500/50 focus:border-red-500"
                        : "border-white/10 focus:ring-primary/50 focus:border-primary/50"
                    } ${props.disabled
                        ? "bg-white/5 cursor-not-allowed opacity-50"
                        : "hover:border-white/20"
                    }`}
                aria-describedby={
                    error ? `${id}-error` : helpText ? `${id}-help` : undefined
                }
                {...props}
            />
            {error && (
                <p
                    id={`${id}-error`}
                    role="alert"
                    className="text-sm text-red-400 font-medium"
                >
                    {error}
                </p>
            )}
            {helpText && !error && (
                <p
                    id={`${id}-help`}
                    className="text-sm text-gray-500"
                >
                    {helpText}
                </p>
            )}
        </div>
    );
}
