import Image from "next/image";

interface OrgEmblemProps {
  logoSrc: string | null;
  monogram: string;
  alt: string;
  theme?: "dark" | "light";
  size?: "sm" | "md" | "lg";
}

const SIZE_CLASSES = {
  sm: "h-11 w-11 text-xs",
  md: "h-14 w-14 text-sm",
  lg: "h-16 w-16 text-base",
};

/**
 * Displays an extracted organisation or institution logo when configured,
 * or renders a crisp bespoke monogram crest as a clean replaceable fallback.
 */
export function OrgEmblem({
  logoSrc,
  monogram,
  alt,
  theme = "light",
  size = "md",
}: OrgEmblemProps) {
  const isDark = theme === "dark";
  const sizeClass = SIZE_CLASSES[size];

  if (logoSrc) {
    return (
      <div
        className={`relative shrink-0 overflow-hidden rounded-lg border ${sizeClass} ${
          isDark
            ? "border-white/15 bg-[#1b1e27]"
            : "border-[#14161d]/12 bg-white"
        }`}
      >
        <Image
          src={logoSrc}
          alt={alt}
          fill
          sizes="64px"
          className="object-contain p-1.5"
        />
      </div>
    );
  }

  return (
    <div
      aria-label={alt}
      className={`relative flex shrink-0 items-center justify-center rounded-lg border font-display font-semibold tracking-wider ${sizeClass} ${
        isDark
          ? "border-[#d4a253]/35 bg-[#1b1e27] text-[#d4a253]"
          : "border-[#14161d]/15 bg-[#f6f4ef] text-[#14161d]"
      }`}
    >
      <span>{monogram}</span>
      <span
        className={`absolute bottom-1 right-1 h-1.5 w-1.5 rounded-full ${
          isDark ? "bg-[#d4a253]/70" : "bg-[#9c6a1c]/70"
        }`}
        aria-hidden="true"
      />
    </div>
  );
}

