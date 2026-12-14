import Image from "next/image";

interface OrgEmblemProps {
  logoSrc: string | null;
  monogram: string;
  alt: string;
  size?: "sm" | "md";
}

const SIZE_CLASSES = {
  sm: "h-10 w-10 text-xs",
  md: "h-12 w-12 text-sm",
};

export function OrgEmblem({
  logoSrc,
  monogram,
  alt,
  size = "md",
}: OrgEmblemProps) {
  const sizeClass = SIZE_CLASSES[size];

  if (logoSrc) {
    return (
      <div
        className={`relative shrink-0 overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] ${sizeClass}`}
      >
        <Image
          src={logoSrc}
          alt={alt}
          fill
          sizes="48px"
          className="object-contain p-1.5"
        />
      </div>
    );
  }

  return (
    <div
      aria-label={alt}
      className={`flex shrink-0 items-center justify-center rounded-lg border border-[var(--accent-border)] bg-[var(--bg-elevated)] font-display font-semibold tracking-wider text-[var(--accent)] ${sizeClass}`}
    >
      <span>{monogram}</span>
    </div>
  );
}
