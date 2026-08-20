import Image from "next/image";

interface MediaSlotProps {
  src: string;
  alt: string;
  /** Applied to the wrapping element (sizing, border, aspect). */
  className?: string;
  /** next/image `sizes` hint. */
  sizes?: string;
  priority?: boolean;
}

/**
 * Real `next/image` usage in place of the export's <image-slot> placeholders.
 * The wrapper is sized by the caller; the image fills and covers it.
 */
export default function MediaSlot({
  src,
  alt,
  className = "",
  sizes = "(max-width: 768px) 100vw, 640px",
  priority = false,
}: MediaSlotProps) {
  return (
    <div className={`relative overflow-hidden bg-slot-bg ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover"
      />
    </div>
  );
}
