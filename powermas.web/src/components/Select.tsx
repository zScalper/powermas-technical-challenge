interface Option {
    id: number | string;
    label: string;
}

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
    label: string;
    options: Option[];
    error?: string;
    placeholder?: string;
}

export const Select = ({ label, options, error, placeholder, ...props }: SelectProps) => {
    return (
        <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-secondary">{label}</label>
            <select
                className={`border rounded-lg p-2 outline-none transition-all focus:ring-2 bg-white
                ${error 
                    ? 'border-red-500 focus:ring-red-200' 
                    : 'border-slate-300 focus:border-accent focus:ring-blue-100'
                }`}
                {...props}
            >
                <option value="">{placeholder || "-- Seleccione --"}</option>
                {options.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                        {opt.label}
                    </option>
                ))}
            </select>
            {error && <span className="text-xs text-red-500">{error}</span>}
        </div>
    );
};