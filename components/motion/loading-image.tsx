"use client";

import { useEffect, useRef, useState, type ImgHTMLAttributes } from "react";
import { Skeleton } from "@/components/dithercn/skeleton";
import { cn } from "@/lib/utils";

type LoadingImageProps = ImgHTMLAttributes<HTMLImageElement> & {
  /** Classes for the placeholder; it fills the image's positioned parent. */
  skeletonClassName?: string;
};

/*
  An image with a dithered skeleton (dithercn Skeleton) behind it while it
  loads. The image fades in over it once decoded and the skeleton is then
  removed. The parent must be positioned.
*/
export function LoadingImage({ className, skeletonClassName, onLoad, ...props }: LoadingImageProps) {
  const ref = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);

  // A cached image can finish before hydration, without a load event.
  useEffect(() => {
    if (ref.current?.complete && ref.current.naturalWidth > 0) setLoaded(true);
  }, []);

  return (
    <>
      {!loaded && (
        <Skeleton aria-hidden="true" color="--dither-ink" className={cn("absolute inset-0 size-full", skeletonClassName)} />
      )}
      {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
      <img
        ref={ref}
        {...props}
        onLoad={(e) => {
          setLoaded(true);
          onLoad?.(e);
        }}
        className={cn("transition-[opacity,transform,translate,scale] duration-700", loaded ? "opacity-100" : "opacity-0", className)}
      />
    </>
  );
}
