import { useState } from "react";
import { Lock, MessageCircle } from "lucide-react";
import { z } from "zod";
import { contactSubjects, siteConfig } from "@/content/site";
import { getWhatsAppLink } from "@/lib/whatsapp";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Informe seu nome."),
  whatsapp: z.string().trim().min(8, "Informe um WhatsApp válido."),
  city: z.string().trim().min(2, "Informe sua cidade."),
  subject: z.enum(contactSubjects, { message: "Selecione um assunto." }),
  details: z.string().trim().max(500, "Use no máximo 500 caracteres.").optional(),
  consent: z.literal(true, { message: "É necessário autorizar o contato." }),
});

export function ContactForm() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const values = {
      name: String(formData.get("name") ?? ""),
      whatsapp: String(formData.get("whatsapp") ?? ""),
      city: String(formData.get("city") ?? ""),
      subject: String(formData.get("subject") ?? ""),
      details: String(formData.get("details") ?? "").trim(),
      consent: formData.get("consent") === "on",
    };

    const result = contactSchema.safeParse(values);
    if (!result.success) {
      const nextErrors: Record<string, string> = {};
      for (const issue of result.error.issues) {
        nextErrors[String(issue.path[0])] = issue.message;
      }
      setErrors(nextErrors);
      return;
    }

    const details = result.data.details || "Prefiro explicar melhor no atendimento.";
    const message = [
      `Olá, Márcia! Vim pela sua página e gostaria de falar sobre ${result.data.subject}.`,
      `Nome: ${result.data.name}`,
      `WhatsApp: ${result.data.whatsapp}`,
      `Cidade: ${result.data.city}`,
      `Detalhes: ${details}`,
    ].join("\n");

    const href = getWhatsAppLink(message);
    if (!href) {
      setErrors({
        form: "Atualize o número de WhatsApp em src/content/site.ts ou na variável VITE_WHATSAPP_NUMBER antes de publicar.",
      });
      return;
    }

    setErrors({});
    setSubmitting(true);
    window.open(href, "_blank", "noopener,noreferrer");
    window.setTimeout(() => setSubmitting(false), 800);
    form.reset();
  }

  return (
    <section id="contato" className="py-24 md:py-32">
      <div className="section-shell">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]">
          <div className="panel p-8 md:p-10">
            <div className="eyebrow">Contato</div>
            <div className="gold-line mt-3" />
            <h2 className="section-title">{siteConfig.contactTitle}</h2>
            <p className="section-copy">{siteConfig.contactDescription}</p>

            <div className="mt-8 space-y-4 text-sm leading-7 text-muted-foreground">
              <p>O primeiro contato já chega mais organizado e com menos troca desnecessária.</p>
              <p>
                Isso ajuda a acelerar a conversa e facilita o entendimento do que precisa
                ser resolvido com prioridade.
              </p>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="panel p-6 md:p-10"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="name" className="text-sm font-semibold text-foreground/82">
                  Nome completo
                </label>
                <input
                  id="name"
                  name="name"
                  maxLength={120}
                  className="input-shell"
                  placeholder="Como você gostaria de ser chamado"
                />
                {errors.name ? (
                  <p className="mt-1.5 text-xs text-red-700">{errors.name}</p>
                ) : null}
              </div>

              <div>
                <label
                  htmlFor="whatsapp"
                  className="text-sm font-semibold text-foreground/82"
                >
                  WhatsApp
                </label>
                <input
                  id="whatsapp"
                  name="whatsapp"
                  maxLength={20}
                  className="input-shell"
                  placeholder="(00) 00000-0000"
                />
                {errors.whatsapp ? (
                  <p className="mt-1.5 text-xs text-red-700">{errors.whatsapp}</p>
                ) : null}
              </div>

              <div>
                <label htmlFor="city" className="text-sm font-semibold text-foreground/82">
                  Cidade
                </label>
                <input
                  id="city"
                  name="city"
                  maxLength={80}
                  className="input-shell"
                  placeholder="Sua cidade"
                />
                {errors.city ? (
                  <p className="mt-1.5 text-xs text-red-700">{errors.city}</p>
                ) : null}
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="subject"
                  className="text-sm font-semibold text-foreground/82"
                >
                  Assunto principal
                </label>
                <select id="subject" name="subject" defaultValue="" className="input-shell">
                  <option value="" disabled>
                    Selecione um assunto
                  </option>
                  {contactSubjects.map((subject) => (
                    <option key={subject} value={subject}>
                      {subject}
                    </option>
                  ))}
                </select>
                {errors.subject ? (
                  <p className="mt-1.5 text-xs text-red-700">{errors.subject}</p>
                ) : null}
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="details"
                  className="text-sm font-semibold text-foreground/82"
                >
                  Resumo do que você precisa
                </label>
                <textarea
                  id="details"
                  name="details"
                  rows={5}
                  maxLength={500}
                  className="input-shell resize-none"
                  placeholder="Explique rapidamente sua dúvida, pendência ou objetivo."
                />
                {errors.details ? (
                  <p className="mt-1.5 text-xs text-red-700">{errors.details}</p>
                ) : null}
              </div>
            </div>

            <label className="mt-6 flex items-start gap-3 text-sm leading-6 text-foreground/78">
              <input type="checkbox" name="consent" className="mt-1 h-4 w-4 accent-[var(--gold)]" />
              <span>
                Autorizo o contato para retorno sobre o atendimento solicitado.
              </span>
            </label>
            {errors.consent ? (
              <p className="mt-1.5 text-xs text-red-700">{errors.consent}</p>
            ) : null}
            {errors.form ? (
              <p className="mt-4 rounded-2xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-900">
                {errors.form}
              </p>
            ) : null}

            <button type="submit" disabled={submitting} className="cta-primary mt-8 w-full">
              <MessageCircle className="h-5 w-5" />
              {submitting ? "Abrindo WhatsApp..." : "Enviar e abrir conversa"}
            </button>

            <p className="mt-5 flex items-center justify-center gap-2 text-xs text-muted-foreground">
              <Lock className="h-3.5 w-3.5" />
              Seus dados são usados apenas para iniciar o atendimento informado.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
