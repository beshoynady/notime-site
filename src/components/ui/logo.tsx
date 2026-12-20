/** The NO TIME logo for light grounds (the brand file, identical to the prototype's). */
import Image from "next/image";

export function Logo({ width = 150, alt, priority }: { width?: number; alt: string; priority?: boolean }) {
  // The file is 3024×807; the height follows the width.
  return (
    <Image src="/images/brand/logo/logo-light-bg.svg" alt={alt} width={width} height={Math.round((width * 807) / 3024)} priority={priority} unoptimized className="block h-auto" />
  );
}
