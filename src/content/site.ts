import {
  BadgeCheck,
  BriefcaseBusiness,
  FileCheck2,
  FileText,
  KeyRound,
  Landmark,
  type LucideIcon,
  MessagesSquare,
  ScanSearch,
} from "lucide-react";

const FALLBACK_WHATSAPP_NUMBER = "5500000000000";

export const siteConfig = {
  brandName: "Márcia Santos",
  role: "Contadora e administradora",
  roleShort: "Contadora",
  pageTitle: "Márcia Santos | Contabilidade e orientação para MEI, IR e aposentadoria",
  metaDescription:
    "Atendimento claro e humano para organizar MEI, Imposto de Renda, aposentadoria e certificado digital.",
  heroBadge: "Atendimento claro, humano e responsável",
  heroTitle:
    "Contabilidade e orientação prática para resolver MEI, Imposto de Renda e aposentadoria sem enrolação.",
  heroDescription:
    "Fale com Márcia Santos para organizar documentos, entender pendências e saber qual próximo passo faz mais sentido para o seu caso.",
  serviceIntro:
    "Estruture a vida financeira, documental e previdenciária com um atendimento que traduz o técnico para uma linguagem simples.",
  aboutTitle: "Visão contábil, administrativa e previdenciária aplicada ao seu caso",
  aboutDescription:
    "O atendimento começa com entendimento do contexto, organização das informações e orientação sobre o melhor próximo passo para cada necessidade.",
  contactTitle: "Solicite uma orientação inicial",
  contactDescription:
    "Preencha o formulário e abra uma conversa pronta no WhatsApp com as informações essenciais do seu caso.",
  whatsappNumber:
    (import.meta.env.VITE_WHATSAPP_NUMBER ?? FALLBACK_WHATSAPP_NUMBER).replace(/\D/g, ""),
  instagramUrl: import.meta.env.VITE_INSTAGRAM_URL ?? "",
  linkedinUrl: import.meta.env.VITE_LINKEDIN_URL ?? "",
};

export const isWhatsappConfigured =
  siteConfig.whatsappNumber.length >= 12 &&
  siteConfig.whatsappNumber !== FALLBACK_WHATSAPP_NUMBER;

export type IconCard = {
  icon: LucideIcon;
  title: string;
  text: string;
  highlight?: string;
};

export const heroHighlights = [
  {
    label: "MEI",
    description: "Rotina, regularização e orientação prática para o dia a dia.",
  },
  {
    label: "IR",
    description: "Declaração com mais organização e menos insegurança.",
  },
  {
    label: "INSS",
    description: "Leitura inicial do cenário previdenciário e próximos passos.",
  },
] as const;

export const serviceCards: IconCard[] = [
  {
    icon: BriefcaseBusiness,
    title: "MEI organizado",
    text: "Orientação para formalização, pendências, DAS, documentos e rotina administrativa do pequeno negócio.",
    highlight: "Mais clareza sobre obrigações e prazos",
  },
  {
    icon: FileText,
    title: "Imposto de Renda",
    text: "Apoio para reunir dados, revisar informações e encaminhar a declaração com mais segurança.",
    highlight: "Menos retrabalho e menos risco por falta de informação",
  },
  {
    icon: Landmark,
    title: "Aposentadoria",
    text: "Leitura inicial do histórico contributivo e dos documentos para entender cenário e alternativas.",
    highlight: "Direção antes de investir tempo no caminho errado",
  },
  {
    icon: KeyRound,
    title: "Certificado digital",
    text: "Suporte para entender uso, emissão e aplicações práticas com foco em agilidade e segurança.",
    highlight: "Acesso mais simples a serviços digitais",
  },
];

export const processSteps: IconCard[] = [
  {
    icon: MessagesSquare,
    title: "1. Primeiro contato",
    text: "A conversa começa pelo WhatsApp ou formulário com uma descrição objetiva da necessidade.",
  },
  {
    icon: ScanSearch,
    title: "2. Leitura do cenário",
    text: "As informações são organizadas para identificar pendências, urgências e o melhor encaminhamento.",
  },
  {
    icon: FileCheck2,
    title: "3. Próximo passo claro",
    text: "Você sai com visão mais prática sobre documentos, prioridade e sequência de atendimento.",
  },
];

export const differentiators: IconCard[] = [
  {
    icon: BadgeCheck,
    title: "Linguagem simples",
    text: "O atendimento traduz termos técnicos para decisões mais claras e objetivas.",
  },
  {
    icon: FileCheck2,
    title: "Organização do atendimento",
    text: "As informações são tratadas com ordem para reduzir retrabalho e insegurança.",
  },
  {
    icon: MessagesSquare,
    title: "Contato orientado",
    text: "Você começa a conversa já com contexto suficiente para ganhar tempo no atendimento.",
  },
];

export const faqItems = [
  {
    question: "O atendimento inicial é feito pelo WhatsApp?",
    answer:
      "Sim. A página prioriza um início de conversa rápido pelo WhatsApp, com contexto suficiente para agilizar o atendimento.",
  },
  {
    question: "A landing page substitui uma consulta completa?",
    answer:
      "Não. Ela serve para captar o contato, qualificar a demanda e orientar o próximo passo. A análise técnica depende do caso e da documentação.",
  },
  {
    question: "Quais assuntos posso tratar por aqui?",
    answer:
      "MEI, Imposto de Renda, aposentadoria, certificado digital e demandas administrativas ligadas à organização do atendimento inicial.",
  },
  {
    question: "Posso explicar meu caso com mais detalhe?",
    answer:
      "Sim. O formulário já possui um campo para resumo, e a conversa pode continuar no WhatsApp com mais detalhes e documentos.",
  },
] as const;

export const contactSubjects = [
  "MEI",
  "Imposto de Renda",
  "Aposentadoria",
  "Certificado digital",
  "Consultoria administrativa",
  "Outro assunto",
] as const;
