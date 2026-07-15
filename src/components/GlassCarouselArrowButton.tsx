"use client";

import Image from "next/image";

type GlassCarouselArrowButtonProps = {
  direction: "left" | "right";
  ariaLabel: string;
  onClick: () => void;
  className?: string;
};

export function GlassCarouselArrowButton({
  direction,
  ariaLabel,
  onClick,
  className
}: GlassCarouselArrowButtonProps) {
  const iconSrc = direction === "left" ? "/images/icons/arrow-left.svg" : "/images/icons/arrow-right.svg";
  const directionClass = direction === "left" ? "left-0 -translate-x-1/2" : "right-0 translate-x-1/2";
  const mergedClassName = [
    "absolute top-1/2 z-10 -translate-y-1/2 rounded-full border border-brand/60 bg-[rgb(0_255_160/0.12)] p-3 text-secondary backdrop-blur-md transition hover:bg-[rgb(0_255_160/0.22)]",
    directionClass,
    className
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      className={mergedClassName}
    >
      <Image src={iconSrc} alt="" width={20} height={20} className="h-5 w-5 object-contain" />
    </button>
  );
}
