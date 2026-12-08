import Image from "next/image";
import { business } from "@/config/business";
import { SampleBadge } from "@/components/common/SampleBadge";

type Props = {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  preload?: boolean;
};

/** Rounded cover image that carries a "Sample image" badge while placeholder photography is in use. */
export function SampleImage({ src, alt, sizes, className = "aspect-[4/3]", preload }: Props) {
  return (
    <div className={`bg-cream-dark relative overflow-hidden rounded-[2rem] ${className}`}>
      <Image src={src} alt={alt} fill sizes={sizes} preload={preload} className="object-cover" />
      {business.usingSampleImages && (
        <SampleBadge className="absolute right-4 bottom-4">Sample image</SampleBadge>
      )}
    </div>
  );
}
