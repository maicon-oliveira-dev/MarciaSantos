import { serviceCards, siteConfig } from "@/content/site";

export function Services() {
  return (
    <section id="servicos" className="py-24 md:py-32">
      <div className="section-shell">
        <div className="max-w-3xl">
          <div className="eyebrow">Serviços</div>
          <div className="gold-line mt-3" />
          <h2 className="section-title">Como a Márcia pode ajudar</h2>
          <p className="section-copy">{siteConfig.serviceIntro}</p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {serviceCards.map(({ icon: Icon, title, text, highlight }) => (
            <article
              key={title}
              className="panel group h-full p-7 transition duration-200 hover:-translate-y-1"
            >
              <div className="flex h-13 w-13 items-center justify-center rounded-2xl bg-primary/8 text-primary transition duration-200 group-hover:bg-gold/18 group-hover:text-primary">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="mt-6 text-2xl leading-tight text-foreground">{title}</h3>
              <p className="mt-4 text-sm leading-7 text-muted-foreground">{text}</p>
              {highlight ? (
                <p className="mt-5 border-t border-border pt-4 text-sm font-semibold text-primary">
                  {highlight}
                </p>
              ) : null}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
