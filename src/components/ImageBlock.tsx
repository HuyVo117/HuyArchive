"use client";

import Image from "next/image";
import { useState } from "react";

export function ImageBlock({ src, alt, variant, eager = false }: { src: string; alt: string; variant: "portrait" | "outdoor"; eager?: boolean }) {
  const [failed, setFailed] = useState(false);
  return failed ? <div className={`image-fallback ${variant}`} role="img" aria-label={alt}><span>{alt}</span></div> : <Image src={src} alt={alt} fill className={variant} quality={90} sizes="(min-width: 1200px) 440px, (min-width: 960px) 340px, (min-width: 768px) 440px, (max-width: 359px) calc(100vw - 40px), calc(100vw - 48px)" preload={eager} onError={() => setFailed(true)} />;
}
