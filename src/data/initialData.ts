import { NetworkProfile, ActionPlanItem, DashboardMetric, VgScoreBreakdown, RoadmapStage, TrendItem } from "../types";
import { SOCIAL_LINKS } from "../config/socialLinks";

export const initialNetworks: NetworkProfile[] = [
  {
    id: "linkedin",
    name: "LinkedIn",
    username: "vinícius-gomes-ferreira-silva",
    url: SOCIAL_LINKS.linkedin,
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=160&auto=format&fit=crop&q=80",
    lastAnalysis: "Hoje às 10:45",
    status: "Em Crescimento",
    qualityScore: 78,
    headline: "Desenvolvedor Full Stack | TypeScript, React, Node.js & Cloud | Criando produtos digitais de alto impacto",
    summary: "Engenheiro de Software apaixonado por construir soluções web modernas e escaláveis. Experiência prática em arquiteturas frontend com React e Next.js, APIs em Node.js e integração de inteligência artificial aplicada ao desenvolvimento.",
    strengths: [
      "Headline com posicionamento claro de stack e entrega de valor",
      "Histórico de formações e projetos recentes bem delineados",
      "Conexões em expansão no setor de desenvolvimento de software"
    ],
    improvements: [
      "Adicionar 3 links de projetos ao vivo na seção 'Em Destaque'",
      "Aumentar densidade de palavras-chave nas descrições de experiências",
      "Solicitar recomendações profissionais de colegas ou mentores"
    ],
    keywords: ["TypeScript", "React.js", "Node.js", "Next.js", "Tailwind CSS", "REST API", "Clean Architecture", "Git"],
    recruiterPotential: "Alto (82%) — Perfil altamente elegível para triagem de Tech Recruiters",
    customNotes: "Priorize a inclusão de métricas nos resultados dos seus projetos (ex: 'redução de 30% no tempo de carregamento')."
  },
  {
    id: "x",
    name: "X (Twitter)",
    username: "@vinciusgomfck5",
    url: SOCIAL_LINKS.x,
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=160&auto=format&fit=crop&q=80",
    lastAnalysis: "Hoje às 09:30",
    status: "Atenção Requerida",
    qualityScore: 62,
    headline: "Dev Fullstack | Documentando aprendizados de engenharia e IA | #BuildInPublic",
    summary: "Engenheiro de Software focado no ecossistema TypeScript e IA. Compartilhando aprendizados diários de código, lições de arquitetura e carreira em tecnologia.",
    strengths: [
      "Bio objetiva com indicação clara do nicho de tecnologia",
      "Foto de perfil profissional e amigável"
    ],
    improvements: [
      "Pouca frequência de publicação semanal (média atual: 1 post/mês)",
      "Baixa interação com postagens de líderes técnicos da comunidade",
      "Falta de um tweet fixado com o melhor projeto ou portfólio"
    ],
    keywords: ["#BuildInPublic", "#WebDev", "#TypeScript", "#TechTwitter", "#FullstackDev"],
    recruiterPotential: "Médio (58%) — Excelente para networking com fundadores e Tech Leads",
    customNotes: "Aproveite discussões em alta sobre ferramentas de desenvolvimento para comentar soluções construtivas."
  },
  {
    id: "github",
    name: "GitHub",
    username: "@viniciusgomesferreirasilva",
    url: SOCIAL_LINKS.github,
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=160&auto=format&fit=crop&q=80",
    lastAnalysis: "Ontem às 18:20",
    status: "Otimizado",
    qualityScore: 84,
    headline: "Full Stack Engineer | React, TypeScript, Cloud & AI",
    summary: "Construindo soluções web robustas com foco em tipagem estrita, performance e experiência do desenvolvedor. Contribuidor ativo da comunidade open source.",
    strengths: [
      "Gráfico de contribuições verde e consistente nos últimos 90 dias",
      "Uso exemplar de TypeScript e boas práticas de versionamento SemVer",
      "Repositórios com commits atômicos e mensagens padronizadas"
    ],
    improvements: [
      "READMEs precisam de GIFs animados e diagramas visuais de arquitetura",
      "Fixar repositórios com links de deploy ativo e credenciais de teste",
      "Criar perfil README com status interativo e links de contato"
    ],
    keywords: ["TypeScript", "React", "Docker", "Node.js", "OpenSource", "CI-CD"],
    recruiterPotential: "Muito Alto (88%) — Prova cabal de capacidade técnica para testes práticos",
    customNotes: "Adicione badges da Shields.io nos READMEs para um acabamento visual impecável."
  }
];

export const initialActionPlan: ActionPlanItem[] = [
  {
    id: "action-1",
    title: "Atualizar resumo do LinkedIn com foco em resultados de negócio",
    priority: "Alta",
    timeMinutes: "15 minutos",
    impact: "Muito Alto",
    benefit: "Aumenta em 45% a permanência de recrutadores e a taxa de convite para entrevistas.",
    category: "LinkedIn",
    completed: false,
    steps: [
      "Substituir introduções clichês por sua proposta única de valor em 2 frases.",
      "Listar as 3 principais tecnologias que você domina com exemplos de onde as aplicou.",
      "Incluir uma chamada para ação clara convidando para conexões e oportunidades."
    ],
    template: `Sou Desenvolvedor de Software focado em transformar requisitos complexos em aplicações web rápidas, acessíveis e escaláveis.

Principais Competências Técnicas:
• Frontend: React, Next.js, TypeScript, Tailwind CSS, Gerenciamento de Estado
• Backend: Node.js, Express, RESTful APIs, PostgreSQL
• Práticas: Clean Code, Testes Automatizados, Git Flow, Integração com IA

Estou sempre aberto a trocar ideias sobre novas tecnologias e explorar oportunidades que demandem autonomia e qualidade de código. Vamos conversar?`
  },
  {
    id: "action-2",
    title: "Construir README profissional com GIF e arquitetura no GitHub",
    priority: "Alta",
    timeMinutes: "25 minutos",
    impact: "Muito Alto",
    benefit: "Tech Leads avaliam a capacidade de documentação e raciocínio técnico antes do código.",
    category: "GitHub",
    completed: false,
    steps: [
      "Gravar um GIF de 10 segundos demonstrando a tela principal do seu melhor projeto.",
      "Adicionar seção 'Decisões de Arquitetura' explicando por que você escolheu essa stack.",
      "Inserir instruções passo a passo para clonar e rodar o projeto localmente com Docker ou npm."
    ],
    template: `# [Nome do Projeto] 🚀
> [Subtítulo de 1 linha descrevendo o problema resolvido]

![Demonstração](./assets/demo.gif)

## 🛠️ Tecnologias & Decisões Técnicas
- **React + TypeScript**: Garante type-safety e previsibilidade em componentes de alta densidade.
- **Tailwind CSS**: Estilização performática sem overhead de classes dinâmicas em runtime.

## 🚀 Como Executar
\`\`\`bash
git clone https://github.com/usuario/projeto.git
npm install
npm run dev
\`\`\``
  },
  {
    id: "action-3",
    title: "Publicar post de aprendizado técnico sobre TypeScript no LinkedIn",
    priority: "Média",
    timeMinutes: "20 minutos",
    impact: "Alto",
    benefit: "Gera autoridade imediata com gestores de engenharia e atrai recrutadores passivos.",
    category: "Conteúdo",
    completed: false,
    steps: [
      "Abrir o Content Generator do VG Social Advisor para gerar o esqueleto do post.",
      "Personalizar o post com um erro que você cometeu e como corrigiu usando generics.",
      "Publicar no horário de pico (terça-feira às 09:00)."
    ]
  },
  {
    id: "action-4",
    title: "Fixar projeto em destaque e bio orientada a valor no X",
    priority: "Média",
    timeMinutes: "10 minutos",
    impact: "Médio",
    benefit: "Transforma visitas acidentais ao seu perfil em novos seguidores da comunidade tech.",
    category: "X",
    completed: false,
    steps: [
      "Atualizar a bio com a frase: 'Construindo produtos web com TypeScript & IA'.",
      "Fixar um post com link direto para seu portfólio ou projeto open source.",
      "Seguir 5 desenvolvedores influentes do ecossistema e comentar em 2 discussões de hoje."
    ]
  }
];

export const initialMetrics: DashboardMetric[] = [
  {
    id: "m-marca",
    name: "Marca Pessoal",
    score: 75,
    previousScore: 68,
    change: +7,
    category: "Posicionamento",
    description: "Reconhecimento da sua identidade profissional e clareza de proposta."
  },
  {
    id: "m-visibilidade",
    name: "Visibilidade",
    score: 68,
    previousScore: 60,
    change: +8,
    category: "Alcance",
    description: "Frequência com que seu perfil e conteúdos aparecem em buscas e feeds."
  },
  {
    id: "m-autoridade",
    name: "Autoridade",
    score: 72,
    previousScore: 67,
    change: +5,
    category: "Percepção",
    description: "Percepção técnica gerada por projetos maduros e postagens aprofundadas."
  },
  {
    id: "m-qualidade",
    name: "Qualidade do Perfil",
    score: 82,
    previousScore: 78,
    change: +4,
    category: "Completude",
    description: "Preenchimento completo de seções, headlines, links e mídias de apoio."
  },
  {
    id: "m-recrutadores",
    name: "Potencial para Recrutadores",
    score: 80,
    previousScore: 74,
    change: +6,
    category: "Oportunidades",
    description: "Índice de atratividade em buscas booleanas e triagens de RH tech."
  },
  {
    id: "m-github",
    name: "GitHub",
    score: 84,
    previousScore: 80,
    change: +4,
    category: "Engenharia",
    description: "Constância de commits, acabamento de READMEs e qualidade do código."
  },
  {
    id: "m-consistencia",
    name: "Consistência",
    score: 66,
    previousScore: 59,
    change: +7,
    category: "Hábitos",
    description: "Regularidade de interações, commits e postagens ao longo dos últimos 30 dias."
  },
  {
    id: "m-conteudo",
    name: "Produção de Conteúdo",
    score: 60,
    previousScore: 50,
    change: +10,
    category: "Voz Digital",
    description: "Frequência e engajamento de posts técnicos e reflexões profissionais."
  }
];

export const initialVgScore: VgScoreBreakdown = {
  overall: 74,
  classification: "Destaque Emergente",
  weeklyChange: +5,
  components: {
    perfilProfissional: 82,
    portfolio: 84,
    consistencia: 66,
    networking: 68,
    conteudo: 60,
    visibilidade: 71
  }
};

export const initialRoadmap: RoadmapStage[] = [
  {
    id: "stage-1",
    number: 1,
    title: "Iniciante — Fundações da Marca Digital",
    subtitle: "Estruturação básica dos perfis e alinhamento de narrativa técnica",
    status: "completed",
    strategicAdvice: "Parabéns por concluir esta fase! Ter perfis limpos e sem informações confusas é o primeiro requisito para não ser descartado na triagem.",
    goals: [
      { id: "g1", text: "Foto profissional e de alta nitidez em todas as redes", completed: true, importance: "Essencial" },
      { id: "g2", text: "Headline do LinkedIn com foco em stack e cargo almejado", completed: true, importance: "Essencial" },
      { id: "g3", text: "Conta no GitHub com perfil configurado e bio técnica", completed: true, importance: "Essencial" }
    ]
  },
  {
    id: "stage-2",
    number: 2,
    title: "Etapa Atual — Portfólio de Alto Impacto",
    subtitle: "Desenvolver portfólio com 3 projetos completos e documentados",
    status: "current",
    strategicAdvice: "Foque em 3 projetos robustos com deploy real e README impecável, em vez de 15 projetos simples de tutorial.",
    goals: [
      { id: "g4", text: "Projeto 1: Aplicação Fullstack com autenticação e deploy ativo", completed: true, importance: "Crítica" },
      { id: "g5", text: "Projeto 2: Aplicação focada em integração com IA / APIs modernas", completed: false, importance: "Diferencial" },
      { id: "g6", text: "Projeto 3: Biblioteca utilitária ou componente open-source documentado", completed: false, importance: "Alto Valor" }
    ]
  },
  {
    id: "stage-3",
    number: 3,
    title: "Próxima Etapa — Presença Consistente no LinkedIn",
    subtitle: "Construção de autoridade técnica através da documentação pública",
    status: "upcoming",
    strategicAdvice: "Não espere saber tudo para publicar. Acompanhe os problemas que você resolve na semana e compartilhe a solução em 200 palavras.",
    goals: [
      { id: "g7", text: "Publicar 2 posts técnicos por semana no LinkedIn", completed: false, importance: "Consistência" },
      { id: "g8", text: "Interagir com comentários relevantes em posts de Tech Leads", completed: false, importance: "Networking" },
      { id: "g9", text: "Fixar os 3 projetos principais na seção 'Em Destaque'", completed: false, importance: "Conversão" }
    ]
  },
  {
    id: "stage-4",
    number: 4,
    title: "Meta Final — Perfil Atrativo para Oportunidades em Tecnologia",
    subtitle: "Marca consolidada com atração passiva de recrutadores e propostas",
    status: "upcoming",
    strategicAdvice: "Quando seu VG Score ultrapassar 80 pontos, as oportunidades virão até você por busca orgânica sem necessidade de candidaturas frias.",
    goals: [
      { id: "g10", text: "Receber 3 ou mais contatos passivos de recrutadores por mês", completed: false, importance: "Resultado" },
      { id: "g11", text: "Alcançar VG Score acima de 80 (Forte Presença Digital)", completed: false, importance: "Métrica VG" },
      { id: "g12", text: "Manter taxa de resposta e conexões ativas na comunidade tech", completed: false, importance: "Sustentabilidade" }
    ]
  }
];

export const initialTrends: TrendItem[] = [
  {
    id: "trend-ai-eng",
    title: "Engenharia de Software com IA (AI-Assisted Dev)",
    growthReason: "Empresas líderes buscam desenvolvedores que aumentam produtividade e criam aplicações com modelos de inteligência artificial integrados.",
    yourOpportunity: "Demonstrar que você sabe orquestrar LLMs, desenhar prompts estruturados e proteger chaves de API em aplicações fullstack.",
    contentIdea: "Post: 'Como integrei o Gemini em uma aplicação web com controle de latência e tipagem TypeScript'.",
    expectedBenefit: "Destaque imediato em 8 de cada 10 entrevistas técnicas para posições de desenvolvimento moderno.",
    difficulty: "Média",
    visibilityPotential: "Muito Alto",
    category: "Inteligência Artificial",
    hotMetric: "+148% em vagas tech"
  },
  {
    id: "trend-clean-ts",
    title: "TypeScript Avançado e Arquitetura Limpa",
    growthReason: "Sistemas complexos necessitam de garantias estritas de tipos para prevenir quebras catastróficas em produção.",
    yourOpportunity: "Mostrar em repositórios reais o domínio de generics, type narrowing e organização modular de código.",
    contentIdea: "Carrossel de 4 slides: '3 padrões de TypeScript que transformaram a segurança do meu código'.",
    expectedBenefit: "Reconhecimento imediato de maturidade de engenharia por Tech Leads que avaliam seu GitHub.",
    difficulty: "Fácil",
    visibilityPotential: "Alto",
    category: "Linguagens & Padrões",
    hotMetric: "+84% em menções"
  },
  {
    id: "trend-fullstack-cloud",
    title: "Fullstack com Práticas Modernas de Cloud & Serverless",
    growthReason: "Com o avanço de Next.js, Vite e containers serverless, as empresas preferem devs que dominam ponta a ponta.",
    yourOpportunity: "Subir projetos que possuam CI/CD básico e deploys ativos com link público e documentação de rota.",
    contentIdea: "Post no LinkedIn: 'Por que escolhi arquitetura serverless para este projeto e quais trade-offs enfrentei'.",
    expectedBenefit: "Aumento expressivo de convites para vagas que exigem autonomia de entrega.",
    difficulty: "Média",
    visibilityPotential: "Muito Alto",
    category: "Infraestrutura & Web",
    hotMetric: "+92% de demanda"
  },
  {
    id: "trend-bip",
    title: "Construção de Autoridade via 'Build in Public'",
    growthReason: "O mercado está cansado de certificados de cursos rápidos. Recrutadores valorizam quem mostra código, erros e acertos em tempo real.",
    yourOpportunity: "Documentar o desenvolvimento dos seus projetos passo a passo, atraindo pessoas que buscam desenvolvedores autênticos.",
    contentIdea: "Post semanal de checkpoint: 'Semana 2 construindo meu novo SaaS: o que funcionou e o bug que me tomou 4 horas'.",
    expectedBenefit: "Crescimento contínuo de audiência qualificada e convites diretos para novos projetos.",
    difficulty: "Fácil",
    visibilityPotential: "Muito Alto",
    category: "Marca Pessoal",
    hotMetric: "+125% em engajamento"
  }
];
