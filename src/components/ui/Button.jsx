const baseClass =
  "inline-flex cursor-pointer items-center justify-center rounded-full px-4 py-2 text-sm font-medium transition disabled:cursor-not-allowed disabled:opacity-60";

const variants = {
  primary: "bg-indigo-600 text-white shadow-sm hover:bg-indigo-700",
  outline:
    "border border-slate-200 bg-white text-slate-700 hover:border-indigo-300 hover:text-indigo-600",
  ghost: "bg-slate-100 text-slate-700 hover:bg-slate-200",
};

const Button = ({
  children,
  variant = "primary",
  type = "button",
  className = "",
  ...props
}) => {
  const variantClass = variants[variant] || variants.primary;

  return (
    <button
      type={type}
      className={`${baseClass} ${variantClass} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
