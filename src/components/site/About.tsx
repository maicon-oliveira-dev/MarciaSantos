import { ArrowRight } from "lucide-react";
import { differentiators, siteConfig } from "@/content/site";

export function About() {
  return (
    <section id="sobre" className="py-24 md:py-32">
      <div className="section-shell">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
          <div className="panel hero-surface overflow-hidden p-8 text-primary-foreground md:p-10">
            <div className="eyebrow text-gold">Sobre o atendimento</div>
            <h2 className="mt-4 text-3xl leading-tight md:text-5xl">
              {siteConfig.aboutTitle}
            </h2>
            <p className="mt-6 max-w-xl text-base leading-8 text-primary-foreground/78 md:text-lg">
              {siteConfig.aboutDescription}
            </p>

            <div className="mt-8 rounded-[1.5rem] border border-white/12 bg-white/8 p-5">
              <p className="text-sm uppercase tracking-[0.2em] text-gold">
                O que você pode esperar
              </p>
              <ul className="mt-4 space-y-3 text-sm leading-7 text-primary-foreground/78">
                <li>Escuta inicial com foco em entender a situação real.</li>
                <li>Orientação clara sobre documentos, pendências e prioridades.</li>
                <li>Uma conversa objetiva para avançar sem ruído desnecessário.</li>
              </ul>
            </div>

            <a href="#contato" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-gold">
              Solicitar orientação
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="grid gap-6 md:grid-cols-3 lg:grid-cols-1">
            {differentiators.map(({ icon: Icon, title, text }) => (
              <article key={title} className="panel h-full p-7">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold/18 text-primary">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-6 text-2xl text-foreground">{title}</h3>
                <p className="mt-4 text-sm leading-7 text-muted-foreground">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
