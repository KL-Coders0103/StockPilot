interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export default function Input({ label, error, className = '', ...rest }: InputProps) {
  return (
    <div className="mb-4">
      {label && <label className="block text-sm font-medium text-espresso mb-1">{label}</label>}
      <input
        className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange ${error ? 'border-red-500' : 'border-rust'} ${className}`}
        {...rest}
      />
      {error && <p className="text-red-600 text-xs mt-1">{error}</p>}
    </div>
  );
}