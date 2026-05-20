import { isWhatsappConfigured, siteConfig } from "@/content/site";

export function getWhatsAppLink(message: string) {
  if (!isWhatsappConfigured) {
    return null;
  }

  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function resolveWhatsAppHref(message: string, fallback = "#contato") {
  return getWhatsAppLink(message) ?? fallback;
}
