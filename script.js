const siteConfig = {
  whatsappNumber: "5500000000000",
  instagramUrl: "",
  linkedinUrl: "",
};

function getWhatsAppLink(message) {
  const digits = siteConfig.whatsappNumber.replace(/\D/g, "");

  if (digits.length < 12 || digits === "5500000000000") {
    return null;
  }

  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

function applyWhatsAppLinks() {
  const links = document.querySelectorAll("[data-whatsapp-link]");

  links.forEach((link) => {
    const message =
      link.getAttribute("data-message") ||
      "Olá, Márcia! Vim pela sua página e gostaria de uma orientação sobre minha situação.";
    const href = getWhatsAppLink(message);

    if (href) {
      link.setAttribute("href", href);
      link.setAttribute("target", "_blank");
      link.setAttribute("rel", "noopener noreferrer");
      return;
    }

    link.setAttribute("href", "#contato");
    link.removeAttribute("target");
    link.removeAttribute("rel");
  });
}

function applySocialLinks() {
  const instagram = document.querySelector('[data-social="instagram"]');
  const linkedin = document.querySelector('[data-social="linkedin"]');

  if (instagram) {
    if (siteConfig.instagramUrl) {
      instagram.href = siteConfig.instagramUrl;
      instagram.target = "_blank";
      instagram.rel = "noopener noreferrer";
    } else {
      instagram.classList.add("is-hidden");
    }
  }

  if (linkedin) {
    if (siteConfig.linkedinUrl) {
      linkedin.href = siteConfig.linkedinUrl;
      linkedin.target = "_blank";
      linkedin.rel = "noopener noreferrer";
    } else {
      linkedin.classList.add("is-hidden");
    }
  }
}

function setupFaq() {
  const items = document.querySelectorAll(".faq-item");

  items.forEach((item) => {
    const trigger = item.querySelector(".faq-trigger");
    const panel = item.querySelector(".faq-panel");
    const symbol = item.querySelector(".faq-symbol");

    trigger?.addEventListener("click", () => {
      const isOpen = item.classList.contains("is-open");

      items.forEach((currentItem) => {
        currentItem.classList.remove("is-open");

        const currentTrigger = currentItem.querySelector(".faq-trigger");
        const currentPanel = currentItem.querySelector(".faq-panel");
        const currentSymbol = currentItem.querySelector(".faq-symbol");

        currentTrigger?.setAttribute("aria-expanded", "false");
        if (currentPanel) currentPanel.hidden = true;
        if (currentSymbol) currentSymbol.textContent = "+";
      });

      if (!isOpen) {
        item.classList.add("is-open");
        trigger.setAttribute("aria-expanded", "true");
        if (panel) panel.hidden = false;
        if (symbol) symbol.textContent = "−";
      }
    });
  });
}

function setupNav() {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".site-nav");

  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

function clearErrors(form) {
  form.querySelectorAll("[data-error-for]").forEach((node) => {
    node.textContent = "";
  });
}

function setFieldError(form, fieldName, message) {
  const node = form.querySelector(`[data-error-for="${fieldName}"]`);
  if (node) node.textContent = message;
}

function setupContactForm() {
  const form = document.getElementById("contact-form");
  const alertBox = document.getElementById("form-alert");

  if (!(form instanceof HTMLFormElement) || !(alertBox instanceof HTMLElement)) {
    return;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    clearErrors(form);
    alertBox.hidden = true;
    alertBox.textContent = "";

    const formData = new FormData(form);
    const name = String(formData.get("name") || "").trim();
    const whatsapp = String(formData.get("whatsapp") || "").trim();
    const city = String(formData.get("city") || "").trim();
    const subject = String(formData.get("subject") || "").trim();
    const details = String(formData.get("details") || "").trim();
    const consent = formData.get("consent") === "on";

    let hasError = false;

    if (name.length < 2) {
      setFieldError(form, "name", "Informe seu nome.");
      hasError = true;
    }

    if (whatsapp.length < 8) {
      setFieldError(form, "whatsapp", "Informe um WhatsApp válido.");
      hasError = true;
    }

    if (city.length < 2) {
      setFieldError(form, "city", "Informe sua cidade.");
      hasError = true;
    }

    if (!subject) {
      setFieldError(form, "subject", "Selecione um assunto.");
      hasError = true;
    }

    if (details.length > 500) {
      setFieldError(form, "details", "Use no máximo 500 caracteres.");
      hasError = true;
    }

    if (!consent) {
      setFieldError(form, "consent", "É necessário autorizar o contato.");
      hasError = true;
    }

    if (hasError) return;

    const href = getWhatsAppLink(
      [
        `Olá, Márcia! Vim pela sua página e gostaria de uma orientação sobre ${subject}.`,
        `Nome: ${name}`,
        `WhatsApp: ${whatsapp}`,
        `Cidade: ${city}`,
        `Detalhes: ${details || "Prefiro explicar melhor no atendimento."}`,
      ].join("\n"),
    );

    if (!href) {
      alertBox.hidden = false;
      alertBox.textContent =
        "Atualize o número de WhatsApp em script.js antes de publicar a página.";
      return;
    }

    window.open(href, "_blank", "noopener,noreferrer");
    form.reset();
  });
}

function applyCurrentYear() {
  const year = document.getElementById("current-year");
  if (year) year.textContent = String(new Date().getFullYear());
}

function setupRevealAnimations() {
  const elements = document.querySelectorAll(".reveal");

  elements.forEach((element) => {
    const delay = element.getAttribute("data-delay");
    if (delay) {
      element.style.setProperty("--reveal-delay", `${delay}ms`);
    }
  });

  if (!("IntersectionObserver" in window)) {
    elements.forEach((element) => element.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.14,
      rootMargin: "0px 0px -8% 0px",
    },
  );

  elements.forEach((element) => observer.observe(element));
}

document.addEventListener("DOMContentLoaded", () => {
  applyCurrentYear();
  applyWhatsAppLinks();
  applySocialLinks();
  setupFaq();
  setupNav();
  setupContactForm();
  setupRevealAnimations();
});
