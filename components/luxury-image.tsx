"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";

type LuxuryImageProps = Omit<ImageProps, "alt"> & {
  alt: string;
  wrapperClassName?: string;
};

export function LuxuryImage({ wrapperClassName, className, ...props }: LuxuryImageProps) {
  const [loaded, setLoaded] = useState(false);
  const { alt, ...rest } = props;

  return (
    <div className={`relative overflow-hidden ${wrapperClassName ?? ""}`}>
      {!loaded && (
        <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-[#ECEDEF] via-[#F6F6F7] to-[#E7E9ED]" />
      )}
      <Image
        {...rest}
        alt={alt}
        className={`${className ?? ""} transition duration-700 ${loaded ? "scale-100 opacity-100" : "scale-[1.02] opacity-0"}`}
        onLoad={(event) => {
          setLoaded(true);
          props.onLoad?.(event);
        }}
      />
    </div>
  );
}
