interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label: string;
    error?: string;
}

export const Input = ({ label, error, className, ...props }: InputProps) => {
    return (
        <div className={`flex flex-col gap-1 ${className}`}>
            <label className="text-sm font-medium text-secondary">{label}</label>
            <input
                className={`border rounded-lg p-2 outline-none transition-all focus:ring-2 
                ${error 
                    ? 'border-red-500 focus:ring-red-200' 
                    : 'border-slate-300 focus:border-accent focus:ring-blue-100'
                }`}
                {...props}
            />
            {error && <span className="text-xs text-red-500">{error}</span>}
        </div>
    );
};