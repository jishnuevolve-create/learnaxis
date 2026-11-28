import useParallax from '../../hooks/useParallax';

/** Image that drifts inside its frame while scrolling (frame stays put). */
export default function ParallaxImage({ src, alt, width, height, aspect = 'aspect-[5/6]', speed = -0.08, className = '', imgClassName = '' }) {
  const ref = useParallax(speed);
  return (
    <div className={`relative overflow-hidden ${aspect} ${className}`}>
      <div ref={ref} className="absolute inset-x-0 -inset-y-[14%]">
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading="lazy"
          decoding="async"
          className={`h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05] ${imgClassName}`}
        />
      </div>
    </div>
  );
}
