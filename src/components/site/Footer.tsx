import { Instagram, Linkedin, MessageCircle } from "lucide-react";
import { isWhatsappConfigured, siteConfig } from "@/content/site";
import { resolveWhatsAppHref } from "@/lib/whatsapp";

const footerMessage =
  "Olá, Márcia! Vim pela sua página e gostaria de uma orientação inicial.";

export function Footer() {
  const socials = [
    {
      href: siteConfig.instagramUrl,
      label: "Instagram",
      icon: Instagram,
    },
    {
      href: siteConfig.linkedinUrl,
      label: "LinkedIn",
      icon: Linkedin,
    },
  ].filter((item) => item.href);

  return (
    <footer className="bg-primary px-4 text-primary-foreground">
      <div className="section-shell">
        <div className="grid gap-10 rounded-t-[2rem] px-2 py-16 md:grid-cols-[1.1fr_0.9fr_0.9fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-gold font-display text-lg font-semibold text-primary">
                M
              </span>
              <div>
                <div className="text-lg font-semibold">{siteConfig.brandName}</div>
                <div className="text-[11px] uppercase tracking-[0.22em] text-primary-foreground/62">
                  {siteConfig.role}
                </div>
              </div>
            </div>

            <p className="mt-5 max-w-md text-sm leading-7 text-primary-foreground/72">
              Atendimento contábil e administrativo com foco em clareza, proximidade e
              encaminhamento responsável para cada demanda inicial.
            </p>
          </div>

          <div>
            <div className="text-xs uppercase tracking-[0.24em] text-gold">Navegação</div>
            <div className="mt-4 space-y-2 text-sm text-primary-foreground/78">
              <a href="#servicos" className="block link-hover">
                Serviços
              </a>
              <a href="#como-funciona" className="block link-hover">
                Como funciona
              </a>
              <a href="#sobre" className="block link-hover">
                Sobre
              </a>
              <a href="#contato" className="block link-hover">
                Contato
              </a>
            </div>
          </div>

          <div>
            <div className="text-xs uppercase tracking-[0.24em] text-gold">Conectar</div>
            <div className="mt-4 flex flex-wrap gap-3">
              <a
                href={resolveWhatsAppHref(footerMessage)}
                target={isWhatsappConfigured ? "_blank" : undefined}
                rel={isWhatsappConfigured ? "noopener noreferrer" : undefined}
                aria-label="WhatsApp"
                className="grid h-11 w-11 place-items-center rounded-full border border-primary-foreground/18 transition duration-200 hover:bg-gold hover:text-primary"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
              {socials.map(({ href, label, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid h-11 w-11 place-items-center rounded-full border border-primary-foreground/18 transition duration-200 hover:bg-gold hover:text-primary"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/12 px-2 py-6 text-xs text-primary-foreground/58">
          © {new Date().getFullYear()} {siteConfig.brandName}. Atualize o WhatsApp e os
          links sociais no arquivo de configuração antes da publicação final.
        </div>
      </div>
    </footer>
  );
}
