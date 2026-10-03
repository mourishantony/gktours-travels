import Image, { type ImageProps } from "next/image";

/**
 * next/image wrapper: local files (/images, /uploads) are optimised by Next;
 * external URLs pasted in the admin are rendered as-is (no remotePatterns needed).
 */
export function SmartImage({ src, alt, ...props }: Omit<ImageProps, "src"> & { src: string }) {
  const external = /^https?:\/\//.test(src);
  return <Image src={src} alt={alt} unoptimized={external} {...props} />;
}
