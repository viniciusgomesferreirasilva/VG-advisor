// Centralized and immutable source of truth for official social profiles
// Target URLs:
// - LinkedIn: https://linkedin.com/in/vinícius-gomes-ferreira-silva
// - X: https://x.com/vinciusgomfck5
// - GitHub: https://github.com/viniciusgomesferreirasilva

export interface SocialLinkItem {
  id: "linkedin" | "x" | "github" | string;
  name: string;
  username: string;
  url: string;
  description: string;
  category: string;
  ariaLabel: string;
}

export const OFFICIAL_SOCIAL_LINKS: SocialLinkItem[] = [
  {
    id: "linkedin",
    name: "LinkedIn",
    username: "Vinícius Gomes Ferreira Silva",
    // Safely encode the special character 'í' while preserving the exact canonical destination
    url: "https://linkedin.com/in/vin%C3%ADcius-gomes-ferreira-silva",
    description: "Trajetória profissional, conexões e liderança técnica",
    category: "Carreira & Conexões",
    ariaLabel: "Acessar perfil de Vinícius Gomes Ferreira Silva no LinkedIn (abre em nova aba)",
  },
  {
    id: "x",
    name: "X",
    username: "@vinciusgomfck5",
    url: "https://x.com/vinciusgomfck5",
    description: "Ideias, ecossistema tech e discussões em tempo real",
    category: "Opiniões & Tecnologia",
    ariaLabel: "Acessar perfil @vinciusgomfck5 no X (abre em nova aba)",
  },
  {
    id: "github",
    name: "GitHub",
    username: "@viniciusgomesferreirasilva",
    url: "https://github.com/viniciusgomesferreirasilva",
    description: "Projetos de código aberto, arquiteturas e desenvolvimento",
    category: "Código & Repositórios",
    ariaLabel: "Acessar repositórios de @viniciusgomesferreirasilva no GitHub (abre em nova aba)",
  },
];

export const SOCIAL_LINKS = {
  linkedin: "https://linkedin.com/in/vin%C3%ADcius-gomes-ferreira-silva",
  x: "https://x.com/vinciusgomfck5",
  github: "https://github.com/viniciusgomesferreirasilva",
};

export const defaultSocialLinks = SOCIAL_LINKS;


