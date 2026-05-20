import { processSteps } from "@/content/site";

export function Process() {
  return (
    <section id="como-funciona" className="py-24 md:py-32">
      <div className="section-shell">
        <div className="soft-surface rounded-[2rem] border border-white/60 px-6 py-12 md:px-10 md:py-14">
          <div className="max-w-3xl">
            <div className="eyebrow">Como funciona</div>
            <div className="gold-line mt-3" />
            <h2 className="section-title">Um fluxo simples para reduzir dúvida e atrito</h2>
            <p className="section-copy">
              Um atendimento inicial mais eficiente começa quando o contato já chega com
              contexto, prioridade e objetivo mais claros.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {processSteps.map(({ icon: Icon, title, text }) => (
              <article key={title} className="panel h-full bg-white/78 p-7">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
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
