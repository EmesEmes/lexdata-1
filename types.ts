export type Language = 'es' | 'en';

export interface ServiceDetail {
  id: string;
  title: string;
  description: string;
  requirements: string[];
  procedures: string[];
}

export interface ServiceCategory {
  id: string;
  title: string;
  icon: string;
  description: string;
  services: ServiceDetail[];
}

export interface ContentData {
  nav: {
    home: string;
    about: string;
    services: string;
    contact: string;
  };
  hero: {
    title: string;
    subtitle: string;
    cta: string;
  };
  intro: {
    title: string;
    text: string;
  };
  mission: {
    title: string;
    text: string;
  };
  vision: {
    title: string;
    text: string;
  };
  services: {
    title: string;
    subtitle: string;
    categories: ServiceCategory[];
  };
  cta: {
    title: string;
    text: string;
    button: string;
  };
  footer: {
    rights: string;
  };
}