import Image from "next/image";

interface BrandLogoProps {
  size?: "sm" | "md" | "lg";
  priority?: boolean;
  className?: string;
}

const SIZE_CLASSES = {
  sm: "h-9 w-[72px]",
  md: "h-11 w-[88px]",
  lg: "h-14 w-[112px]",
};

export function BrandLogo({
  size = "md",
  priority = false,
  className = "",
}: BrandLogoProps) {
  return (
    <span
      className={`relative inline-flex items-center justify-center rounded-md bg-white overflow-hidden ring-1 ring-white/15 shrink-0 ${SIZE_CLASSES[size]} ${className}`}
    >
      <Image
        src="/assets/aistudio/Qynt_LOGO_fcec9fb0.jpg"
        alt="QYNT Creatives — Immerse, Inspire, Create official logo"
        fill
        sizes={size === "lg" ? "112px" : size === "sm" ? "72px" : "88px"}
        priority={priority}
        referrerPolicy="no-referrer"
        className="object-cover object-center"
      />
    </span>
  );
}
