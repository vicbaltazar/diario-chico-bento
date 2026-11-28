// src/components/pixel-decor.tsx

export function PixelDivider({
  src,
  alt,
  multiply = false,
  pixelated = false,
}: {
  src: string;
  alt: string;
  multiply?: boolean;
  pixelated?: boolean;
}) {
  return (
    <div className="my-8 flex w-full justify-center overflow-hidden">
      <img
        src={src}
        alt={alt}
        className={`h-auto max-w-full select-none ${
          multiply ? "mix-blend-multiply" : ""
        }`}
        style={pixelated ? { imageRendering: "pixelated" } : undefined}
      />
    </div>
  );
}

type BadgeItem = {
  src: string;
  alt: string;
};

export function PixelBadgeRow({
  items,
  label,
}: {
  items: BadgeItem[];
  label?: string;
}) {
  return (
    <div className="flex flex-col items-start gap-2">
      {label && (
        <span className="text-xs font-extrabold uppercase tracking-wider text-[#407516]">
          {label}
        </span>
      )}
      <div className="flex flex-wrap items-center gap-2">
        {items.map((item) => (
          <img
            key={item.src}
            src={item.src}
            alt={item.alt}
            className="h-auto w-auto shrink-0 select-none transition-transform duration-150 hover:-translate-y-0.5 hover:scale-105"
            style={{ imageRendering: "pixelated" }}
          />
        ))}
      </div>
    </div>
  );
}