import { ArrowRight, BadgeCheck, MessageCircle, ShieldCheck } from "lucide-react";
import marciaPortrait from "@/assets/marcia-portrait.jpg";
import { heroHighlights, isWhatsappConfigured, siteConfig } from "@/content/site";
import { resolveWhatsAppHref } from "@/lib/whatsapp";

const heroMessage =
  "Olá, Márcia! Vim pela sua página e gostaria de uma orientação inicial.";

export function Hero() {
  return (
    <section id="topo" className="px-4 pt-4 text-primary-foreground">
      <div className="section-shell">
        <div className="hero-surface relative overflow-hidden rounded-[2rem]">
          <div className="grid-overlay absolute inset-0 opacity-[0.08]" />
          <div className="absolute inset-y-0 right-0 hidden w-1/2 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.12),transparent_62%)] lg:block" />

          <div className="relative grid gap-12 px-6 pb-18 pt-16 md:px-10 md:pb-22 md:pt-20 lg:grid-cols-[minmax(0,1.08fr)_380px] lg:items-center lg:px-14">
            <div className="max-w-3xl">
              <div className="fade-up inline-flex items-center gap-2 rounded-full border border-gold/25 bg-white/8 px-4 py-2 text-xs uppercase tracking-[0.22em] text-gold">
                <ShieldCheck className="h-4 w-4" />
                {siteConfig.heroBadge}
              </div>

              <h1 className="fade-up-delay mt-6 text-4xl leading-[1.02] md:text-6xl">
                {siteConfig.heroTitle}
              </h1>

              <p className="mt-6 max-w-2xl text-lg leading-8 text-primary-foreground/78 md:text-xl">
                {siteConfig.heroDescription}
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a
                  href={resolveWhatsAppHref(heroMessage)}
                  target={isWhatsappConfigured ? "_blank" : undefined}
                  rel={isWhatsappConfigured ? "noopener noreferrer" : undefined}
                  className="cta-primary"
                >
                  <MessageCircle className="h-5 w-5" />
                  Falar no WhatsApp
                </a>
                <a href="#contato" className="cta-secondary">
                  Preencher formulário
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>

              <div className="mt-10 grid gap-4 md:grid-cols-3">
                {heroHighlights.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-[1.4rem] border border-white/12 bg-white/7 p-4 backdrop-blur"
                  >
                    <div className="flex items-center gap-2 text-gold">
                      <BadgeCheck className="h-4 w-4" />
                      <span className="text-sm font-semibold tracking-[0.18em]">
                        {item.label}
                      </span>
                    </div>
                    <p className="mt-3 text-sm leading-6 text-primary-foreground/72">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mx-auto w-full max-w-[380px]">
              <div className="relative">
                <div className="absolute -inset-6 rounded-[2.25rem] bg-gold/18 blur-3xl" />
                <div className="panel relative overflow-hidden rounded-[2rem] border-white/12 bg-white/7">
                  <div className="aspect-[4/5] overflow-hidden">
                    <img
                      src={marciaPortrait}
                      alt="Retrato profissional de Márcia Santos"
                      className="h-full w-full object-cover"
                      loading="eager"
                      fetchPriority="high"
                    />
                  </div>
                  <div className="space-y-4 border-t border-white/10 bg-primary/72 p-6">
                    <div>
                      <p className="text-xl font-semibold">{siteConfig.brandName}</p>
                      <p className="mt-1 text-sm uppercase tracking-[0.18em] text-gold">
                        {siteConfig.role}
                      </p>
                    </div>
                    <div className="rounded-[1.35rem] border border-white/10 bg-white/7 p-4 text-sm leading-6 text-primary-foreground/78">
                      Atendimento para quem quer entender pendências, organizar documentos
                      e sair com um próximo passo mais claro.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
