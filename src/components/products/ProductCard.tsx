import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ImageOff } from "lucide-react";
import type { Product } from "@/types/product";
import { brand } from "@/config/brand";
import { business } from "@/config/business";
import { getCategoryLabel } from "@/data/categories";
import { formatPrice, getStartingPrice } from "@/lib/format";
import { buildProductEnquiryMessage, buildWhatsAppUrl } from "@/lib/whatsapp";
import { SampleBadge } from "@/components/common/SampleBadge";
import { WhatsAppIcon } from "@/components/common/WhatsAppIcon";

const availabilityLabel: Record<Product["availability"], string> = {
  "in-stock": "Available",
  "made-to-order": "Made to order",
  seasonal: "Seasonal",
  "out-of-stock": "Currently unavailable",
};

export function ProductCard({ product }: { product: Product }) {
  const image = product.images[0];
  const startingPrice = getStartingPrice(product.priceByWeight);
  const href = `/products/${product.slug}`;

  return (
    <article className="group flex h-full flex-col">
      <Link href={href} className="bg-cream relative block aspect-[4/5] overflow-hidden rounded-2xl">
        {image ? (
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
        ) : (
          <div className="text-ink-muted flex h-full flex-col items-center justify-center gap-2">
            <ImageOff className="size-6" aria-hidden />
            <span className="text-xs tracking-widest uppercase">Photo coming soon</span>
          </div>
        )}
        {image && business.usingSampleImages && (
          <SampleBadge className="absolute top-3 left-3">Sample image</SampleBadge>
        )}
      </Link>

      <div className="flex flex-1 flex-col gap-2 pt-5">
        <p className="text-gold-dark text-[11px] font-medium tracking-[0.2em] uppercase">
          {getCategoryLabel(product.category)} · {availabilityLabel[product.availability]}
        </p>
        <h3 className="text-brown text-2xl font-semibold">
          <Link href={href} className="hover:decoration-gold hover:underline hover:underline-offset-4">
            {product.name}
          </Link>
        </h3>
        <p className="text-ink-muted text-sm leading-relaxed">{product.shortDescription}</p>

        <div className="mt-auto flex items-end justify-between gap-3 pt-4">
          <p className="text-ink text-sm">
            {startingPrice !== null && (
              <>
                <span className="text-ink-muted">From </span>
                <span className="text-lg font-semibold">{formatPrice(startingPrice)}</span>
                <span className="text-ink-muted"> / {product.availableWeights[0]}</span>
              </>
            )}
            {business.usingSamplePrices && (
              <span className="text-ink-muted/80 block text-[11px] tracking-widest uppercase">
                Sample price
              </span>
            )}
          </p>
          <div className="flex items-center gap-1">
            <a
              href={buildWhatsAppUrl(buildProductEnquiryMessage(product.name, brand.name))}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Order ${product.name} on WhatsApp`}
              className="border-brown/20 text-brown hover:border-brown hover:bg-brown hover:text-cream grid size-10 place-items-center rounded-full border transition-colors"
            >
              <WhatsAppIcon />
            </a>
            <Link
              href={href}
              aria-label={`View ${product.name}`}
              className="border-brown/20 text-brown hover:border-brown hover:bg-brown hover:text-cream grid size-10 place-items-center rounded-full border transition-colors"
            >
              <ArrowUpRight className="size-4" aria-hidden />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
