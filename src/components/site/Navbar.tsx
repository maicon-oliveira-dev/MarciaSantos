import { MessageCircle } from "lucide-react";
import { isWhatsappConfigured, siteConfig } from "@/content/site";
import { resolveWhatsAppHref } from "@/lib/whatsapp";

const navbarMessage =
  "Olá, Márcia! Vim pela sua página e gostaria de entender como você pode me ajudar.";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 px-4 pt-4">
      <div className="section-shell">
        <div className="flex items-center justify-between rounded-full border border-white/45 bg-primary/92 px-4 py-3 text-primary-foreground shadow-[0_18px_45px_-32px_rgba(8,24,19,0.95)] backdrop-blur md:px-6">
          <a href="#topo" className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-full bg-gold font-display text-lg font-semibold text-primary">
              M
            </span>
            <div className="leading-tight">
              <div className="text-base font-semibold">{siteConfig.brandName}</div>
              <div className="text-[11px] uppercase tracking-[0.22em] text-primary-foreground/68">
                {siteConfig.role}
              </div>
            </div>
          </a>

          <nav className="hidden items-center gap-7 text-sm text-primary-foreground/78 md:flex">
            <a href="#servicos" className="link-hover">
              Serviços
            </a>
            <a href="#como-funciona" className="link-hover">
              Como funciona
            </a>
            <a href="#sobre" className="link-hover">
              Sobre
            </a>
            <a href="#faq" className="link-hover">
              FAQ
            </a>
          </nav>

          <a
            href={resolveWhatsAppHref(navbarMessage)}
            target={isWhatsappConfigured ? "_blank" : undefined}
            rel={isWhatsappConfigured ? "noopener noreferrer" : undefined}
            className="hidden items-center gap-2 rounded-full bg-gold px-4 py-2 text-sm font-semibold text-primary transition duration-200 hover:-translate-y-0.5 hover:brightness-105 sm:inline-flex"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp
          </a>
        </div>
      </div>
    </header>
  );
}
