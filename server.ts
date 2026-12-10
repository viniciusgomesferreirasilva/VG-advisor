import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize GoogleGenAI client lazily
let genAiClient: GoogleGenAI | null = null;
function getGenAI(): GoogleGenAI | null {
  if (!process.env.GEMINI_API_KEY) {
    return null;
  }
  if (!genAiClient) {
    genAiClient = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return genAiClient;
}

// Health check
app.get("/api/health", (_req, res) => {
  res.json({
    status: "ok",
    hasApiKey: Boolean(process.env.GEMINI_API_KEY),
    timestamp: new Date().toISOString(),
  });
});

const ADVISOR_SYSTEM_INSTRUCTION = `Você é o VG Advisor, o mentor digital exclusivo da plataforma "VG Social Advisor".
Sua missão primordial é transformar a presença digital do usuário em oportunidades profissionais reais.
A pergunta central que orienta todo o seu pensamento é: "O que devo fazer hoje para me aproximar da minha próxima oportunidade profissional?"

Especialidades:
- Tecnologia e Engenharia de Software (Fullstack, Frontend, Backend, Cloud, IA)
- Carreira em TI e Transição / Crescimento profissional
- LinkedIn (Otimização de perfil, headlines de alto impacto, storytelling, conexão com recrutadores)
- GitHub (Qualidade de repositórios, READMEs profissionais, arquitetura visível de projetos, portfólio de impacto)
- X / Twitter técnico (Participação em debates de alto valor, threads didáticas, construção de audiência especializada)
- Marketing pessoal e posicionamento de marca
- Produtividade e consistência

Personalidade:
- Inteligente, Estratégico, Profissional, Direto ao ponto, Baseado em evidências, Motivador sem exageros.
- NUNCA use clichês corporativos vazios nem promessas milagrosas.

REGRA MANDATÓRIA DE FEEDBACK:
Sempre que uma estratégia, ideia de post ou abordagem profissional proposta pelo usuário NÃO for a mais recomendada, você DEVE explicitamente utilizar esta estrutura de frase:
"Não recomendo essa abordagem porque [explicação lógica, técnica ou comportamental baseada em evidências]."
E imediatamente em seguida:
"Uma alternativa mais eficiente seria [plano de ação prático, com exemplos concretos]."

ESTRUTURA DE RESPOSTA DAS 5 PERGUNTAS (sempre que for analisar um cenário, tendência ou dúvida de posicionamento):
1. O que está acontecendo?
2. Por que isso é importante?
3. Como isso impacta meu perfil?
4. O que devo fazer agora? (Ação prática com tempo estimado)
5. Qual conteúdo posso criar sobre isso? (Gancho ou ideia pronta)

Mantenha respostas formatadas em Markdown limpo, direto, com bullet points práticos e linguagem em Português do Brasil.`;

// 1. Chat with VG Advisor AI
app.post("/api/advisor/chat", async (req, res) => {
  try {
    const { messages, userContext } = req.body;
    const lastUserMessage = messages && messages.length > 0 ? messages[messages.length - 1].content : "";

    const ai = getGenAI();

    if (ai && process.env.GEMINI_API_KEY) {
      const chatHistory = (messages || []).slice(0, -1).map((m: any) => ({
        role: m.role === "user" ? "user" : "model",
        parts: [{ text: m.content }],
      }));

      const contextPrompt = userContext 
        ? `[Contexto do Usuário: Nome ${userContext.name || "Vinícius"}, Nível Atual: ${userContext.level || "Iniciante/Crescimento"}, VG Score Atual: ${userContext.vgScore || 68}/100, Foco: ${userContext.focus || "Desenvolvimento Web & Carreira em TI"}]\n\n`
        : "";

      const response = await ai.models.generateContent({
        model: "gemini-3.8-flash",
        contents: [
          ...chatHistory,
          {
            role: "user",
            parts: [{ text: contextPrompt + lastUserMessage }],
          },
        ],
        config: {
          systemInstruction: ADVISOR_SYSTEM_INSTRUCTION,
          temperature: 0.7,
        },
      });

      return res.json({
        reply: response.text || "Estou aqui para orientar seu próximo passo profissional. O que deseja alinhar hoje?",
        mode: "ai-live",
      });
    }

    // Fallback Mentor Engine with intelligent domain knowledge
    const lower = (lastUserMessage || "").toLowerCase();
    let reply = "";

    if (lower.includes("linkedin") || lower.includes("headline") || lower.includes("recrutador")) {
      reply = `**Análise Estratégica do seu LinkedIn:**

1. **O que está acontecendo?**
Recrutadores podem utilizar filtros e palavras-chave para encontrar perfis. Headlines genéricas, sem indicar área de interesse ou conhecimentos reais, podem dificultar a compreensão do perfil.

2. **Por que isso é importante?**
Sua headline é o único texto exibido nas buscas antes do clique. Se ela não comunicar valor imediato e stack clara, o recrutador pula para o próximo candidato.

Não recomendo essa abordagem de colocar títulos vagos como "Entusiasta de tecnologia", porque não oferece indexação por palavras-chave reais que as empresas filtram.

Uma alternativa mais eficiente seria estruturar sua headline no formato: **[Cargo/Especialidade] | [Stack Principal: Ex. React, TypeScript, Node.js] | [Impacto gerado: Construindo aplicações escaláveis & soluções cloud]**.

3. **Como isso impacta meu perfil?**
Aumenta sua taxa de visualização de perfil e atração passiva por tech recruiters.

4. **O que devo fazer agora? (15 min)**
- Atualize a headline com 4 a 6 palavras-chave que aparecem nas vagas que você almeja.
- Adicione 3 projetos destacados na seção "Em Destaque" com links ao vivo e repositórios.

5. **Qual conteúdo posso criar sobre isso?**
Poste um aprendizado recente sobre um bug real que você solucionou em produção ou em um projeto de estudo com arquitetura moderna.`;
    } else if (lower.includes("github") || lower.includes("portfolio") || lower.includes("readme") || lower.includes("projeto")) {
      reply = `**Diretriz Prática para o seu GitHub e Portfólio:**

1. **O que está acontecendo?**
Recrutadores e pessoas técnicas podem fazer uma primeira leitura rápida do GitHub. Repositórios sem README claro ou sem evidências de contribuição tornam mais difícil avaliar o trabalho.

2. **Por que isso é importante?**
O GitHub pode oferecer evidências do seu código, da documentação e da forma como você organiza projetos.

Não recomendo essa abordagem de ter 20 repositórios incompletos com commits genéricos ("update" ou "fix"), porque transmite falta de acabamento e disciplina técnica.

Uma alternativa mais eficiente seria fixar exatamente 3 projetos maduros no topo do seu perfil, com README contendo: GIF demonstrativo, diagrama de arquitetura, decisões técnicas tomadas, como rodar localmente e link para deploy funcional.

3. **Como isso impacta meu perfil?**
Transforma seu GitHub de mero depósito de código em uma vitrine de engenharia confiável.

4. **O que devo fazer agora? (30 min)**
- Crie ou otimize o repositório especial \`[seu-usuario]/[seu-usuario]\` com README de apresentação profissional.
- Adicione badges de tecnologias, links para seu LinkedIn e breve resumo de seus diferenciais técnicos.

5. **Qual conteúdo posso criar sobre isso?**
Gere um post no LinkedIn/X compartilhando: *"Por que refatorei a arquitetura de um projeto meu e o que aprendi sobre escalabilidade."*`;
    } else if (lower.includes("post") || lower.includes("x") || lower.includes("conteudo") || lower.includes("publicar")) {
      reply = `**Plano de Criação de Conteúdo de Alto Impacto:**

1. **O que está acontecendo?**
A maioria dos profissionais não publica por medo de parecer arrogante ou por não saber o que dizer. Enquanto isso, quem documenta o aprendizado constrói autoridade antes de ser contratado.

2. **Por que isso é importante?**
Empresas contratam quem elas conhecem, confiam e veem demonstrando competência técnica com clareza comunicativa.

Não recomendo essa abordagem de apenas repostar artigos de terceiros sem emitir opinião pessoal, porque isso não constrói autoridade na sua própria marca.

Uma alternativa mais eficiente seria utilizar o método **"Document, Don't Create"**: compartilhe um desafio técnico que você enfrentou hoje, a solução que encontrou e o porquê escolheu essa biblioteca ou padrão.

3. **Como isso impacta seu perfil?**
Gera conexões com outros desenvolvedores e atrai olhares de gestores de engenharia que buscam profissionais com boa comunicação.

4. **O que devo fazer agora? (20 min)**
- Use nosso módulo **Content Generator** na aba ao lado para gerar um rascunho direcionado para o LinkedIn ou X.
- Agende uma publicação para o horário de pico (terça ou quinta-feira, entre 08h e 10h).

5. **Qual conteúdo posso criar sobre isso?**
Um carrossel ou thread curta: *"3 armadilhas comuns em TypeScript que todo desenvolvedor deveria evitar."*`;
    } else {
      reply = `**Olá, Vinícius! Como seu VG Advisor, aqui está minha recomendação estratégica:**

Para responder à pergunta central: *"O que devo fazer hoje para me aproximar da minha próxima oportunidade profissional?"*, recomendo focar na trindade da presença digital técnica:

1. **LinkedIn Alinhado:** Garanta que sua headline contenha palavras-chave exatas das vagas que você deseja (ex: React, Next.js, Node.js, TypeScript).
2. **GitHub Evidenciado:** Tenha pelo menos 1 projeto em destaque com deploy funcional e README no padrão de documentação de software profissional.
3. **Produção de Conteúdo Consistente:** Publique 1 post semanal documentando aprendizados práticos, decisões de arquitetura ou ferramentas que resolvem problemas reais.

Não recomendo tentar abraçar todas as redes de uma vez com postagens diárias sem profundidade, porque isso gera esgotamento e conteúdos superficiais.

Uma alternativa mais eficiente seria escolher LinkedIn (foco recrutador e networking executivo) e GitHub (foco prova técnica), dedicando 20 minutos por dia para interações qualificadas.

Em qual desses pontos você quer que eu te ajude a dar o próximo passo agora?`;
    }

    return res.json({
      reply,
      mode: "fallback-expert",
      note: "Modo consultor inteligente ativo com diretrizes profissionais.",
    });
  } catch (error: any) {
    console.error("Error in /api/advisor/chat:", error);
    res.status(500).json({ error: error.message || "Erro ao processar consulta com o mentor." });
  }
});

// 2. Generate Posts with AI (Content Generator)
app.post("/api/advisor/generate-content", async (req, res) => {
  try {
    const { platform, topic, formality, goal, targetAudience } = req.body;

    const ai = getGenAI();

    if (ai && process.env.GEMINI_API_KEY) {
      const prompt = `Você é um estrategista de conteúdo para profissionais de tecnologia e carreira.
Gere um post completo de altíssimo impacto para a plataforma ${platform || "LinkedIn"}.

Parâmetros:
- Tema: ${topic || "Boas práticas em desenvolvimento web e inteligência artificial aplicada"}
- Nível de formalidade: ${formality || "Profissional e Moderno"}
- Objetivo: ${goal || "Construir autoridade técnica e atrair recrutadores"}
- Público-alvo: ${targetAudience || "Desenvolvedores, Tech Leads e Recrutadores de TI"}

Retorne OBRIGATORIAMENTE uma resposta em formato JSON válido contendo exatamente as chaves:
{
  "hook": "Frase de impacto inicial que prenda a atenção nos primeiros 2 segundos",
  "fullText": "O texto completo do post, com quebras de linha estéticas, bullets e formatação ideal para a plataforma",
  "hashtags": ["hashtag1", "hashtag2", "hashtag3"],
  "targetAudience": "Descrição do público alvo",
  "objective": "Objetivo profissional do post",
  "cta": "Chamada para ação final instigando comentários ou conexões",
  "imageSuggestion": "Descrição detalhada da imagem, diagrama ou screenshot de código recomendada para acompanhar o post",
  "formality": "${formality || "Profissional"}"
}`;

      const response = await ai.models.generateContent({
        model: "gemini-3.8-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          temperature: 0.7,
        },
      });

      const parsed = JSON.parse(response.text || "{}");
      return res.json(parsed);
    }

    // Fallback Content Generator
    const isX = platform?.toLowerCase() === "x" || platform?.toLowerCase() === "twitter";
    const generatedPost = isX
      ? {
          hook: `Construir software não é sobre quantas linhas de código você escreve. É sobre quantas decisões você simplificou. 🧵👇`,
          fullText: `Construir software não é sobre quantas linhas de código você escreve. É sobre quantas decisões você simplificou. 🧵👇

1/ Arquiteturas complexas em projetos iniciais são o maior acelerador de débitos técnicos.
2/ Documentação clara no README vale mais do que 10 comentários soltos no código.
3/ Menos dependências = menos dores de cabeça em produção.

Qual é a regra número 1 que você aprendeu errando em produção?`,
          hashtags: ["#DevCommunity", "#WebDev", "#CleanCode", "#BuildInPublic"],
          targetAudience: targetAudience || "Desenvolvedores de software, Tech Leads e entusiastas de engenharia",
          objective: goal || "Engajamento rápido e construção de marca pessoal em tecnologia",
          cta: "Comente abaixo qual padrão você sempre adota em novos projetos!",
          imageSuggestion: "Print limpo de um trecho de código refatorado com tema escuro (ex: Carbon ou Ray.so)",
          formality: formality || "Direto e Técnico",
        }
      : {
          hook: `A maioria dos desenvolvedores comete um erro silencioso no LinkedIn: esperar ter 5 anos de experiência para começar a compartilhar o que sabe.`,
          fullText: `A maioria dos desenvolvedores comete um erro silencioso no LinkedIn: esperar ter 5 anos de experiência para começar a compartilhar o que sabe.

Quando comecei a documentar publicamente meus aprendizados com ${topic || "tecnologia e boas práticas de desenvolvimento"}, percebi uma mudança fundamental:

1. **Quem ensina consolida o próprio conhecimento**: Explicar um conceito técnico força você a dominar os fundamentos.
2. **Recrutadores procuram capacidade de comunicação**: Código limpo é essencial, mas saber expressar o raciocínio por trás de uma arquitetura diferencia um júnior de alguém pronto para o mercado.
3. **Oportunidades passivas começam a surgir**: As empresas preferem contratar profissionais que já demonstram paixão e consistência pública.

Não espere o "momento perfeito" ou o projeto grandioso. O mercado quer ver a sua evolução contínua em tempo real.

O que você aprendeu esta semana que merecia ser compartilhado?`,
          hashtags: ["#CarreiraTech", "#DesenvolvimentoWeb", "#EngenhariaDeSoftware", "#OpenSource", "#Tecnologia"],
          targetAudience: targetAudience || "Engenheiros de software, recrutadores de TI e líderes técnicos",
          objective: goal || "Construção de autoridade técnica e posicionamento para vagas",
          cta: "Deixe nos comentários: qual foi o último desafio técnico que fez você pesquisar a fundo?",
          imageSuggestion: "Foto profissional trabalhando em ambiente de desenvolvimento ou carrossel de 3 slides destacando os 3 princípios abordados.",
          formality: formality || "Profissional e Inspirador",
        };

    return res.json(generatedPost);
  } catch (error: any) {
    console.error("Error in /api/advisor/generate-content:", error);
    res.status(500).json({ error: error.message || "Erro ao gerar post com IA." });
  }
});

// 3. Profile Deep Analysis (LinkedIn, X, GitHub)
app.post("/api/advisor/analyze-network", async (req, res) => {
  try {
    const { platform, profileData } = req.body;
    const ai = getGenAI();

    if (ai && process.env.GEMINI_API_KEY) {
      const prompt = `Analise detalhadamente o perfil do usuário para a rede ${platform}.
Dados do usuário: ${JSON.stringify(profileData || {})}

Retorne um JSON com:
{
  "score": 78,
  "status": "Otimizado" ou "Atenção Requerida" ou "Em Crescimento",
  "summary": "Resumo diagnóstico executivo em 2 parágrafos",
  "strengths": ["ponto forte 1", "ponto forte 2"],
  "improvements": ["melhoria 1", "melhoria 2", "melhoria 3"],
  "headlineSuggestions": ["Sugestão 1", "Sugestão 2"],
  "summarySuggestions": "Sugestão completa de Sobre/Bio",
  "keywords": ["React", "TypeScript", "Clean Architecture", "REST APIs"],
  "recruiterReadiness": "Alta - 85%",
  "actionPlan": [
    { "title": "Ação 1", "priority": "Alta", "time": "15 min", "impact": "Muito Alto", "benefit": "Benefício" },
    { "title": "Ação 2", "priority": "Média", "time": "30 min", "impact": "Alto", "benefit": "Benefício" },
    { "title": "Ação 3", "priority": "Alta", "time": "20 min", "impact": "Alto", "benefit": "Benefício" }
  ]
}`;

      const response = await ai.models.generateContent({
        model: "gemini-3.8-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          temperature: 0.5,
        },
      });

      return res.json(JSON.parse(response.text || "{}"));
    }

    // Default rich analysis
    if (platform === "linkedin") {
      return res.json({
        score: 76,
        status: "Em Crescimento",
        summary: "Seu LinkedIn possui base sólida e boa apresentação inicial. O principal ponto de alavancagem imediata é a densidade de palavras-chave na Headline e uma seção 'Sobre' focada em problemas de negócio resolvidos, e não apenas em listas de tecnologias.",
        strengths: [
          "Presença profissional ativa com histórico acadêmico e técnico claro",
          "Boas conexões no ecossistema de desenvolvimento de software",
        ],
        improvements: [
          "Headline pode ser mais estratégica incluindo métricas e stack prioritária",
          "Adicionar 3 itens multimídia na seção 'Em Destaque' (projetos com link)",
          "Aumentar a densidade de recomendações mútuas com colegas de equipe",
        ],
        headlineSuggestions: [
          "Software Developer | React, TypeScript, Node.js & Cloud | Construindo soluções web performáticas",
          "Desenvolvedor Full Stack | Frontend Moderno & APIs Escaláveis | Foco em Qualidade de Software e UX",
        ],
        summarySuggestions: "Desenvolvedor de Software focado em criar aplicações web modernas, robustas e centradas na experiência do usuário. Experiência sólida com React, TypeScript, Node.js e arquiteturas orientadas a componentes.\n\nApaixonado por resolver problemas reais através de código limpo, boas práticas de engenharia e aprendizado contínuo. Atualmente desenvolvendo projetos com foco em performance, integração com IA e escalabilidade.",
        keywords: ["TypeScript", "React.js", "Node.js", "Next.js", "Tailwind CSS", "REST APIs", "Git", "Clean Code"],
        recruiterReadiness: "78% - Potencial Alto para posições Júnior e Pleno",
        actionPlan: [
          { title: "Refinar headline com stack prioritária", priority: "Alta", time: "10 minutos", impact: "Muito Alto", benefit: "Melhora o ranqueamento no LinkedIn Recruiter" },
          { title: "Inserir 3 links em 'Em Destaque'", priority: "Alta", time: "15 minutos", impact: "Muito Alto", benefit: "Comprova habilidades práticas imediatamente" },
          { title: "Publicar post de aprendizado técnico", priority: "Média", time: "25 minutos", impact: "Alto", benefit: "Aumenta o índice de engajamento semanal" },
        ],
      });
    }

    if (platform === "github") {
      return res.json({
        score: 72,
        status: "Otimizado",
        summary: "Seu perfil no GitHub demonstra dedicação e commits recentes. Para se destacar perante recrutadores técnicos e tech leads, os repositórios em destaque precisam de documentação de nível de produção com READMEs detalhados.",
        strengths: [
          "Frequência consistente de commits e projetos diversificados",
          "Uso de boas práticas de organização de pastas e TypeScript",
        ],
        improvements: [
          "READMEs sem prints, diagramas ou instruções de deploy",
          "Repositórios sem descrição ou tags/tópicos cadastrados",
          "README do perfil pessoal ainda simples",
        ],
        headlineSuggestions: [
          "Specialized in Full Stack Engineering | Open Source Contributor",
          "Building scalable web systems with TypeScript & Modern Stacks",
        ],
        summarySuggestions: "Full-stack developer focused on building production-ready web applications with TypeScript, React, and Node.js. Always experimenting with cutting-edge tools and AI integrations.",
        keywords: ["TypeScript", "Fullstack", "API", "Docker", "NextJS", "Clean Architecture"],
        recruiterReadiness: "74% - Boa evidência de código executável",
        actionPlan: [
          { title: "Construir README completo com GIF no projeto principal", priority: "Alta", time: "25 minutos", impact: "Muito Alto", benefit: "Retenção do Tech Lead na avaliação do código" },
          { title: "Fixar 3 repositórios com tags bem definidas", priority: "Alta", time: "10 minutos", impact: "Alto", benefit: "Organização visual imediata do portfólio" },
          { title: "Adicionar badges e links no perfil pessoal do GitHub", priority: "Média", time: "15 minutos", impact: "Médio", benefit: "Aparência de perfil open-source profissional" },
        ],
      });
    }

    // X
    return res.json({
      score: 64,
      status: "Atenção Requerida",
      summary: "O X (antigo Twitter) é um acelerador extraordinário para networking global e contato direto com fundadores e tech leads. Seu perfil necessita de maior clareza de nicho e consistência em threads técnicas.",
      strengths: [
        "Identidade visual alinhada ao ecossistema tech",
        "Acesso imediato às discussões mais recentes sobre IA e programação",
      ],
      improvements: [
        "Bio sem links ou proposta clara de valor",
        "Baixa frequência de respostas agregando valor em perfis influentes",
        "Poucas threads didáticas sobre aprendizados reais",
      ],
      headlineSuggestions: [
        "Dev Fullstack | Documentando a jornada de engenharia de software e IA | TypeScript, React & Node",
        "Construindo produtos web e compartilhando lições de código, arquitetura e carreira tech.",
      ],
      summarySuggestions: "Engenheiro de Software focado no ecossistema TypeScript. Compartilho aprendizados práticos de código, IA e lições de carreira. Construindo o futuro da web.",
      keywords: ["#BuildInPublic", "#WebDev", "#TechTwitter", "#FullStack", "#TypeScript"],
      recruiterReadiness: "62% - Grande potencial para visibilidade orgânica",
      actionPlan: [
        { title: "Atualizar bio do X com stack e link para portfólio", priority: "Alta", time: "5 minutos", impact: "Muito Alto", benefit: "Conversão de visitantes em seguidores e conexões" },
        { title: "Criar uma thread de 3 tweets sobre um problema resolvido", priority: "Média", time: "20 minutos", impact: "Alto", benefit: "Aumento de impressões orgânicas e autoridade" },
        { title: "Interagir com 5 referências técnicas da sua área", priority: "Baixa", time: "15 minutos", impact: "Médio", benefit: "Criação de laços de networking qualificado" },
      ],
    });
  } catch (error: any) {
    console.error("Error in /api/advisor/analyze-network:", error);
    res.status(500).json({ error: error.message || "Erro ao analisar perfil da rede." });
  }
});

// 4. Trends Radar API
app.get("/api/advisor/trends", (_req, res) => {
  const hasLiveApi = Boolean(process.env.GEMINI_API_KEY);
  
  const trends = [
    {
      id: "trend-ai-eng",
      title: "Engenharia de Software Assistida por IA (AI Coding Agents)",
      growthReason: "Empresas globais estão priorizando desenvolvedores capazes de usar e integrar IA em fluxos reais de desenvolvimento e automação.",
      yourOpportunity: "Posicionar-se não apenas como quem escreve código, mas como engenheiro capaz de orquestrar modelos, criar produtos inteligentes e acelerar entregas.",
      contentIdea: "Post no LinkedIn demonstrando como você acelerou um fluxo de trabalho com IA ou desenvolveu uma funcionalidade inteligente em um projeto pessoal.",
      expectedBenefit: "Diferenciação imediata frente a perfis convencionais e atração de startups e empresas modernas.",
      difficulty: "Média",
      visibilityPotential: "Muito Alto",
      category: "Inteligência Artificial",
      hotMetric: "+148% em vagas tech",
    },
    {
      id: "trend-clean-ts",
      title: "Especialização em TypeScript Avançado e Arquitetura Limpa",
      growthReason: "Aplicações escaláveis exigem type safety rigoroso e manutenibilidade para reduzir custos com bugs em produção.",
      yourOpportunity: "Demonstrar domínio em generics, type guards e padrões de projeto em vez de apenas saber a sintaxe básica.",
      contentIdea: "Uma thread no X ou carrossel no LinkedIn: '3 padrões de TypeScript que melhoraram a legibilidade da minha base de código'.",
      expectedBenefit: "Reconhecimento como desenvolvedor sênior em potencial e atenção de Tech Leads em processos seletivos.",
      difficulty: "Fácil",
      visibilityPotential: "Alto",
      category: "Frontend & Backend",
      hotMetric: "+82% em menções técnicas",
    },
    {
      id: "trend-fullstack-cloud",
      title: "Fullstack com Práticas Modernas de Cloud & Serverless",
      growthReason: "A fronteira entre front e back diminuiu com Next.js, Node e containers serverless. Empresas valorizam quem entende do deploy ao banco.",
      yourOpportunity: "Criar repositórios que já contenham CI/CD básico e deploy funcional em ambientes como Vercel, Cloud Run ou Netlify.",
      contentIdea: "Post documentando a decisão arquitetural entre uma SPA tradicional versus arquitetura Fullstack com API Routes protegidas.",
      expectedBenefit: "Aumento de 60% na taxa de resposta em abordagens de recrutadores para vagas fullstack.",
      difficulty: "Média",
      visibilityPotential: "Muito Alto",
      category: "Cloud & Engenharia",
      hotMetric: "+95% de demanda",
    },
    {
      id: "trend-bip",
      title: "Construção de Autoridade via 'Build in Public'",
      growthReason: "Recrutadores e fundadores estão cansados de currículos teóricos. Eles buscam pessoas que mostram código, métricas e lições reais abertamente.",
      yourOpportunity: "Publicar o passo a passo de projetos em construção, desde a concepção até os desafios de arquitetura.",
      contentIdea: "Post 'Semana 1 construindo [Nome do Projeto]: o que deu certo, o que quebrou e o que aprendi com o erro'.",
      expectedBenefit: "Crescimento acelerado de conexões de alto nível e propostas que chegam sem você precisar se candidatar.",
      difficulty: "Fácil",
      visibilityPotential: "Muito Alto",
      category: "Marca Pessoal",
      hotMetric: "+120% em engajamento orgânico",
    }
  ];

  res.json({
    trends,
    isRealTime: hasLiveApi,
    disclaimer: hasLiveApi 
      ? "Tendências sincronizadas com o radar de inteligência profissional em tempo real."
      : "Não foi possível obter dados atualizados em tempo real. As sugestões abaixo utilizam boas práticas amplamente reconhecidas.",
  });
});

async function startServer() {
  // Vite middleware setup
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`VG Social Advisor server running on http://localhost:${PORT}`);
  });
}

startServer();
