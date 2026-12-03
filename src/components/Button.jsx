import { Link } from 'react-router-dom';

/**
 * Editorial rectangular button without heavy shadows.
 * Supports primary (charcoal fill), secondary (outline), and link (underlined text) variants.
 */
export function Button({
  children,
  variant = 'primary',
  href,
  to,
  className = '',
  ...props
}) {
  const baseStyles =
    'inline-flex items-center justify-center gap-2.5 text-xs uppercase tracking-[0.18em] font-medium transition-colors duration-300 ease-out rounded-none cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed';

  const variants = {
    primary:
      'bg-charcoal text-ivory px-7 py-4 border border-charcoal hover:bg-bronze hover:border-bronze',
    'primary-light':
      'bg-ivory text-charcoal px-7 py-4 border border-ivory hover:bg-sand hover:border-sand hover:text-charcoal',
    secondary:
      'bg-transparent text-charcoal px-7 py-4 border border-charcoal/40 hover:border-charcoal hover:bg-charcoal/5',
    'secondary-light':
      'bg-transparent text-ivory px-7 py-4 border border-ivory/50 hover:border-ivory hover:bg-ivory/10',
    underline:
      'bg-transparent text-charcoal px-0 py-1.5 border-b border-charcoal/40 hover:border-bronze hover:text-bronze',
    'underline-light':
      'bg-transparent text-ivory px-0 py-1.5 border-b border-ivory/50 hover:border-ivory',
  };

  const classes = `${baseStyles} ${variants[variant] ?? variants.primary} ${className}`;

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
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
