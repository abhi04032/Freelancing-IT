import { Link } from 'react-router-dom';

const VARIANT_CLASSES = {
  primary:
    'bg-navy-primary text-white hover:bg-navy-secondary shadow-sm hover:shadow-md border border-transparent',
  accent:
    'bg-brand-accent text-white hover:bg-[#2468C5] shadow-sm hover:shadow-[0_0_16px_rgba(47,128,237,0.3)] border border-transparent',
  secondary:
    'bg-white text-navy-primary border border-navy-secondary/20 hover:bg-brand-light hover:border-brand-accent hover:text-brand-accent shadow-sm',
  ghostDark:
    'bg-white/10 text-white border border-white/20 hover:bg-white/20',
};

export function Button({
  children,
  variant = 'primary',
  to = null,
  href = null,
  className = '',
  type = 'button',
  ...props
}) {
  const baseClasses =
    'inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold transition-all duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2 disabled:opacity-60 disabled:pointer-events-none';

  const classes = `${baseClasses} ${VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
}
