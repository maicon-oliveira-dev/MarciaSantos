import { MessageCircle } from "lucide-react";
import { isWhatsappConfigured } from "@/content/site";
import { resolveWhatsAppHref } from "@/lib/whatsapp";

const floatingMessage =
  "Olá, Márcia! Vim pela sua página e gostaria de uma orientação inicial.";

export function FloatingWhatsapp() {
  return (
    <a
      href={resolveWhatsAppHref(floatingMessage)}
      target={isWhatsappConfigured ? "_blank" : undefined}
      rel={isWhatsappConfigured ? "noopener noreferrer" : undefined}
      aria-label={isWhatsappConfigured ? "Falar no WhatsApp" : "Ir para o formulário"}
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground shadow-[0_20px_40px_-24px_rgba(8,24,19,0.95)] transition duration-200 hover:-translate-y-0.5 hover:bg-primary/92"
    >
      <MessageCircle className="h-4 w-4" />
      <span>{isWhatsappConfigured ? "Falar agora" : "Solicitar contato"}</span>
    </a>
  );
}
