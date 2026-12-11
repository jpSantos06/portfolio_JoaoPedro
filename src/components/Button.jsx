import { Link } from "react-router-dom";

const variants = {
  primary: "bg-copper-400 text-slate-950 hover:bg-copper-300 shadow-glow",
  secondary: "border border-slate-300/20 bg-white/5 text-current hover:border-copper-400/60 hover:bg-copper-400/10",
  ghost: "text-copper-400 hover:bg-copper-400/10",
};

export default function Button({
  children,
  href,
  to,
  onClick,
  variant = "primary",
  className = "",
  type = "button",
  ...props
}) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper-400 disabled:pointer-events-none disabled:opacity-50 ${variants[variant] ?? variants.primary} ${className}`;

  if (to) {
    return <Link to={to} className={classes} {...props}>{children}</Link>;
  }

  if (href) {
    return <a href={href} className={classes} {...props}>{children}</a>;
  }

  return (
    <button type={type} onClick={onClick} className={classes} {...props}>
      {children}
    </button>
  );
}