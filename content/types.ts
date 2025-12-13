export type CopyMode = 'emocional' | 'corporativo' | 'directo';

export interface Brand {
  name: string;
  tagline: string;
  logo?: string;
}

export interface Offer {
  promiseH1: string;
  promiseH2: string;
  timeframe: string;
}

export interface Pain {
  title: string;
  description: string;
}

export interface Solution {
  title: string;
  description: string;
}

export interface Module {
  title: string;
  description: string;
  duration?: string;
}

export interface Bonus {
  title: string;
  description: string;
  value?: string;
}

export interface Plan {
  name: string;
  price: string;
  originalPrice?: string;
  features: string[];
  cta: string;
  popular?: boolean;
  checkoutUrl?: string;
}

export interface Stat {
  value: string;
  label: string;
  description?: string;
}

export interface Objection {
  question: string;
  answer: string;
}

export interface SocialProof {
  type: 'testimonial' | 'case-study' | 'statistic';
  content: string;
  author?: string;
  role?: string;
  result?: string;
}

export interface ContactChannel {
  type: 'whatsapp' | 'instagram' | 'email' | 'phone';
  label: string;
  value: string;
  url?: string;
}

export interface SEO {
  title: string;
  description: string;
  keywords?: string[];
  ogImage?: string;
}

export interface SectionBase {
  id: string;
  type: SectionType;
  title?: string;
  subtitle?: string;
  background?: 'default' | 'muted' | 'accent';
}

export type SectionType =
  | 'hero'
  | 'social-proof'
  | 'cards'
  | 'text-block'
  | 'modules'
  | 'bonuses'
  | 'pricing'
  | 'accordion'
  | 'contact'
  | 'footer'
  | 'stats';

export interface HeroSection extends SectionBase {
  type: 'hero';
  offer: Offer;
  pains: Pain[];
  cta: {
    primary: string;
    secondary?: string;
    anchor?: string;
  };
}

export interface SocialProofSection extends SectionBase {
  type: 'social-proof';
  items: SocialProof[];
}

export interface CardsSection extends SectionBase {
  type: 'cards';
  items: Solution[];
}

export interface TextBlockSection extends SectionBase {
  type: 'text-block';
  content: string;
  alignment?: 'left' | 'center' | 'right';
}

export interface ModulesSection extends SectionBase {
  type: 'modules';
  modules: Module[];
}

export interface BonusesSection extends SectionBase {
  type: 'bonuses';
  bonuses: Bonus[];
}

export interface PricingSection extends SectionBase {
  type: 'pricing';
  plans: Plan[];
}

export interface StatsSection extends SectionBase {
  type: 'stats';
  stats: Stat[];
}

export interface AccordionSection extends SectionBase {
  type: 'accordion';
  objections: Objection[];
}

export interface ContactSection extends SectionBase {
  type: 'contact';
  channels: ContactChannel[];
  message?: string;
}

export interface FooterSection extends SectionBase {
  type: 'footer';
  brand: Brand;
  links?: Array<{ label: string; url: string }>;
}

export type Section =
  | HeroSection
  | SocialProofSection
  | CardsSection
  | TextBlockSection
  | ModulesSection
  | BonusesSection
  | PricingSection
  | StatsSection
  | AccordionSection
  | ContactSection
  | FooterSection;

export interface ContentInputs {
  copyMode: CopyMode;
  brand: Brand;
  offer: Offer;
  pains: Pain[];
  solutions: Solution[];
  modules?: Module[];
  bonuses?: Bonus[];
  plans: Plan[];
  stats?: Stat[];
  objections?: Objection[];
  socialProof: SocialProof[];
  contact: ContactChannel[];
  seo: SEO;
}

export interface ProcessedContent {
  inputs: ContentInputs;
  sections: Section[];
}

