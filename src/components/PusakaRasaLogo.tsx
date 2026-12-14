import Image from "next/image";
import React from "react";

interface BadgeProps {
  className?: string;
}

export function OlehOlehBadge({ className = "h-10 w-10" }: BadgeProps) {
  return (
    <Image
      src="/logo-oleh-oleh-madiun.png"
      alt="Logo Oleh-Oleh Madiun"
      width={160}
      height={160}
      className={`${className} rounded-full object-contain`}
    />
  );
}
