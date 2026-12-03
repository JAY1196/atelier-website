import { getImageSlot } from '../data/images';

/**
 * Renders a responsive optimized WebP image from `images.js` if available,
 * or a neutral ivory/beige architectural placeholder showing the expected slot name.
 */
export function EditorialImage({
  slot,
  alt,
  sizes,
  priority = false,
  darkPlaceholder = false,
  className = '',
  imgClassName = '',
}) {
  const asset = getImageSlot(slot);

  if (!asset || !asset.ready) {
    const bgClass = darkPlaceholder
      ? 'bg-charcoal text-sand/80 border-sand/15'
      : 'bg-beige text-muted border-charcoal/10';

    return (
      <div
        role="img"
        aria-label={alt || asset?.alt || slot}
        className={`relative flex h-full w-full items-center justify-center border ${bgClass} ${className}`}
      >
        <div className="px-4 text-center">
          <span className="block label-uppercase opacity-75">Image Slot</span>
          <span className="mt-1 block font-mono text-xs opacity-60">
            {asset?.rawFilename ?? `${slot}.jpg`}
          </span>
        </div>
      </div>
    );
  }

  return (
    <img
      src={asset.src}
      srcSet={asset.srcSet}
      sizes={sizes || asset.sizes}
      width={asset.width}
      height={asset.height}
      alt={alt || asset.alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding={priority ? 'sync' : 'async'}
      style={
        asset.placeholder
          ? {
              backgroundImage: `url(${asset.placeholder})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }
          : undefined
      }
      className={`h-full w-full object-cover ${imgClassName} ${className}`}
    />
  );
}
