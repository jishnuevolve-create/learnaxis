const base =
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 select-none';

const variants = {
  primary: 'bg-brand-700 text-white hover:bg-brand-800 focus-visible:ring-brand-700',
  accent: 'bg-accent-600 text-white hover:bg-accent-700 focus-visible:ring-accent-500',
  outline: 'border border-ink/15 bg-white text-ink hover:border-brand-700 hover:text-brand-700 focus-visible:ring-brand-700',
  whatsapp: 'bg-whatsapp text-white hover:bg-whatsapp-dark focus-visible:ring-whatsapp',
  light: 'bg-white text-brand-800 hover:bg-accent-50 focus-visible:ring-white focus-visible:ring-offset-brand-800',
  ghostLight: 'border border-white/30 text-white hover:bg-white/10 focus-visible:ring-white focus-visible:ring-offset-brand-800',
};

const sizes = {
  sm: 'h-10 px-4 text-sm',
  md: 'h-12 px-5 text-[15px]',
  lg: 'h-[54px] px-7 text-[15px]',
};

/**
 * Reusable button. Renders an <a> when `href` is given, otherwise a <button>.
 * External links open in a new tab safely.
 */
export default function Button({
  href,
  variant = 'primary',
  size = 'md',
  className = '',
  external,
  children,
  ...props
}) {
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`;

  if (href) {
    const isExternal = external ?? /^https?:\/\//.test(href);
    return (
      <a
        href={href}
        className={classes}
        {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  );
}
