import { siteConfig } from '../../config/siteConfig';

/**
 * Vector rebuild of the Learn Axis logo (wordmark + orange "x" +
 * "Find Your Direction"), so it stays sharp at every size.
 * `light` renders the white version for dark backgrounds.
 */
export function AxisX({ className = '' }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <g fill="currentColor">
        {/* Two crossing bars with angled, arrow-cut ends */}
        <path d="M5 2 L13 2 L38 34 L35 38 L27 38 L2 6 Z" />
        <path d="M35 2 L38 6 L13 38 L5 38 L2 34 L27 2 Z" />
      </g>
    </svg>
  );
}

export default function Logo({ light = false, className = '', asLink = true }) {
  const word = light ? 'text-white' : 'text-brand-700';
  const Tag = asLink ? 'a' : 'span';
  return (
    <Tag
      {...(asLink ? { href: '#home', 'aria-label': `${siteConfig.name}, back to top` } : {})}
      className={`inline-flex flex-col items-end leading-none ${className}`}
    >
      <span className={`flex items-baseline font-display text-[27px] font-medium tracking-[-0.01em] ${word}`}>
        Learna
        <AxisX className="mx-[1px] h-[0.56em] w-[0.56em] translate-y-[0.02em] self-baseline text-accent-500" />
        is
      </span>
      <span className={`mt-[3px] text-[8.5px] font-medium tracking-[0.06em] ${light ? 'text-white/75' : 'text-ink-soft'}`}>
        Find Your Direction
      </span>
    </Tag>
  );
}
