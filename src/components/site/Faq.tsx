import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { faqItems } from "@/content/site";

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section id="faq" className="py-24 md:py-32">
      <div className="section-shell">
        <div className="soft-surface rounded-[2rem] border border-white/60 px-6 py-12 md:px-10 md:py-14">
          <div className="max-w-3xl">
            <div className="eyebrow">Perguntas frequentes</div>
            <div className="gold-line mt-3" />
            <h2 className="section-title">Dúvidas que costumam travar o primeiro contato</h2>
            <p className="section-copy">
              O objetivo aqui é reduzir objeção e deixar claro o papel da página no
              processo de atendimento.
            </p>
          </div>

          <div className="mt-12 space-y-3">
            {faqItems.map((item, index) => {
              const isOpen = openIndex === index;

              return (
                <article key={item.question} className="panel overflow-hidden bg-white/82">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? -1 : index)}
                    className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left transition hover:bg-accent/40"
                  >
                    <span className="text-lg font-semibold text-foreground">
                      {item.question}
                    </span>
                    {isOpen ? (
                      <Minus className="h-5 w-5 shrink-0 text-primary" />
                    ) : (
                      <Plus className="h-5 w-5 shrink-0 text-primary" />
                    )}
                  </button>
                  {isOpen ? (
                    <div className="px-6 pb-6 text-sm leading-7 text-muted-foreground">
                      {item.answer}
                    </div>
                  ) : null}
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
