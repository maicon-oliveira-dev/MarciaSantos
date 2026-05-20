import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { Services } from "@/components/site/Services";
import { About } from "@/components/site/About";
import { ContactForm } from "@/components/site/ContactForm";
import { Faq } from "@/components/site/Faq";
import { Footer } from "@/components/site/Footer";
import { FloatingWhatsapp } from "@/components/site/FloatingWhatsapp";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Márcia Santos — Contadora e Administradora | MEI, IR e Aposentadoria" },
      {
        name: "description",
        content:
          "Orientação contábil e administrativa para MEI, Imposto de Renda, Aposentadoria e Certificado Digital. Fale com Márcia Santos pelo WhatsApp.",
      },
      { property: "og:title", content: "Márcia Santos — Contadora e Administradora" },
      {
        property: "og:description",
        content:
          "Atendimento humano para MEI, Imposto de Renda, Aposentadoria e Certificado Digital.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <Services />
      <About />
      <ContactForm />
      <Faq />
      <Footer />
      <FloatingWhatsapp />
    </main>
  );
}
