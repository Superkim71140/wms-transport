import Image from "next/image";

interface BrandLogoProps {
  /** Enable diagonal GPU-masked specular light-sweep (default: false) */
  sheen?: boolean;
  /** Preload above-the-fold logo image (maps to Next.js 16 `preload`) */
  priority?: boolean;
  /** Render crisp white emblem plate for dark backgrounds such as the Footer */
  darkSurface?: boolean;
  /** Accessible alt text for the official brand logo */
  alt?: string;
  /** Optional size classes for the underlying logo image */
  imageClassName?: string;
}

export default function BrandLogo({
  sheen = false,
  priority = false,
  darkSurface = false,
  alt = "WMS TRANSPORT",
  imageClassName,
}: BrandLogoProps) {
  const imgSizeClass =
    imageClassName ?? (darkSurface ? "h-10 sm:h-11 w-auto object-contain" : "h-9 sm:h-11 w-auto object-contain");

  const emblem = (
    <span className="wms-logo-wrap relative inline-flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-[1.03]">
      <Image
        src="/images/logoWMS.webp"
        alt={alt}
        width={128}
        height={74}
        preload={priority}
        className={`${imgSizeClass} block`}
      />
      {sheen ? (
        <span aria-hidden="true" className="wms-logo-sheen-mask">
          <span className="wms-logo-sheen-beam" />
        </span>
      ) : null}
    </span>
  );

  if (darkSurface) {
    return (
      <div className="bg-white/95 px-2.5 py-1.5 rounded-xl shadow-xs shrink-0 inline-flex items-center justify-center">
        {emblem}
      </div>
    );
  }

  return emblem;
}
