import { brand } from "@/config/brand";
import { buildGeneralEnquiryMessage, buildWhatsAppUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/common/WhatsAppIcon";

/** Always-visible shortcut to chat with the shop on WhatsApp. */
export function FloatingWhatsApp() {
  return (
    <a
      href={buildWhatsAppUrl(buildGeneralEnquiryMessage(brand.name))}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="group fixed right-4 bottom-4 z-40 inline-flex items-center gap-2 rounded-full bg-[#25D366] p-3.5 text-white shadow-lg shadow-black/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1ebe5b] hover:shadow-xl sm:right-6 sm:bottom-6 sm:px-5"
    >
      <span
        aria-hidden
        className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#25D366]/40 [animation-duration:3s] motion-reduce:hidden"
      />
      <WhatsAppIcon className="size-6" />
      <span className="hidden text-sm font-medium sm:inline">Order on WhatsApp</span>
    </a>
  );
}
