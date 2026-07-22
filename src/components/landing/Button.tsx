import Link from "next/link";

interface ButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "outline" | "ghost" | "orange" | "whatsapp";
  size?: "sm" | "md" | "lg";
  href?: string;
  onClick?: () => void;
  className?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  icon?: React.ReactNode;
  fullWidth?: boolean;
}

const variants = {
  primary:
    "bg-navy-900 text-white hover:bg-navy-800 shadow-lg shadow-navy-900/20",
  secondary:
    "bg-white text-navy-900 hover:bg-gray-50 shadow-lg shadow-black/5 border border-gray-200",
  outline:
    "bg-transparent text-navy-900 border-2 border-navy-900 hover:bg-navy-900 hover:text-white",
  ghost:
    "bg-transparent text-navy-900 hover:bg-navy-50",
  orange:
    "bg-orange-500 text-white hover:bg-orange-600 shadow-lg shadow-orange-500/30",
  whatsapp:
    "bg-green-500 text-white hover:bg-green-600 shadow-lg shadow-green-500/30",
};

const sizes = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-base",
  lg: "px-8 py-4 text-lg",
};

export default function Button({
  children,
  variant = "primary",
  size = "md",
  href,
  onClick,
  className = "",
  type = "button",
  disabled = false,
  icon,
  fullWidth = false,
}: ButtonProps) {
  const base = `inline-flex items-center justify-center gap-2 font-semibold rounded-xl transition-all duration-200 ${variants[variant]} ${sizes[size]} ${fullWidth ? "w-full" : ""} ${disabled ? "opacity-50 cursor-not-allowed" : ""} ${className}`;

  if (href) {
    return (
      <Link href={href} className={base}>
        {icon && <span>{icon}</span>}
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={base}>
      {icon && <span>{icon}</span>}
      {children}
    </button>
  );
}
