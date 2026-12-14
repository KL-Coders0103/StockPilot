interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  loading?: boolean;
}

export default function Button({
  variant = 'primary', loading, children, className = '', ...rest
}: ButtonProps) {
  const base = 'px-4 py-2 rounded-lg font-semibold transition-colors disabled:opacity-50';
  const variants = {
    primary: 'bg-[#FF6A00] text-white hover:bg-[#A63A00]',
    secondary: 'bg-[#5A1F00] text-[#FFE2C2] hover:bg-[#2A0E00]',
    ghost: 'bg-transparent text-[#2A0E00] hover:bg-[#FFB36B]',
    danger: 'bg-red-600 text-white hover:bg-red-700',
  };
  return (
    <button className={`${base} ${variants[variant]} ${className}`}
      disabled={loading || rest.disabled} {...rest}>
      {loading ? 'Loading...' : children}
    </button>
  );
}