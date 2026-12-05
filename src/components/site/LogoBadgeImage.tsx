import { cn } from "@/lib/utils";

type LogoBadgeImageProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  imageClassName?: string;
  eager?: boolean;
};

export function LogoBadgeImage({
  src,
  alt,
  width,
  height,
  className,
  imageClassName,
  eager = false,
}: LogoBadgeImageProps) {
  return (
    <div className={cn("relative pb-5 pl-5 md:pb-7 md:pl-7", className)}>
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={eager ? "eager" : "lazy"}
        className={cn("aspect-[4/3] w-full object-cover", imageClassName)}
      />
      <img
        src="/images/alfa-blue-logo-t2.png"
        alt=""
        aria-hidden="true"
        width={96}
        height={96}
        className="absolute bottom-0 left-0 h-14 w-14 object-contain md:h-20 md:w-20 lg:h-24 lg:w-24"
      />
    </div>
  );
}
