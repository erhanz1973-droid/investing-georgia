import { brandImages } from "@/lib/images";
import { cn } from "@/lib/utils/cn";
import Image from "next/image";
import Link from "next/link";

interface LogoProps {
  href?: string;
  priority?: boolean;
  className?: string;
  imageClassName?: string;
}

export function Logo({
  href = "/",
  priority = false,
  className,
  imageClassName,
}: LogoProps) {
  return (
    <Link href={href} className={cn("inline-flex shrink-0", className)}>
      <Image
        src={brandImages.logo}
        alt="Investing Georgia — Real Estate & Property"
        width={180}
        height={120}
        priority={priority}
        className={cn("h-10 w-auto object-contain lg:h-12", imageClassName)}
      />
    </Link>
  );
}
