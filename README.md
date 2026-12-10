# VG Advisor — aplicação experimental

Aplicação web experimental para explorar ferramentas de organização de presença digital e planejamento de carreira. A interface reúne painel, perfis de redes, planos de ação, oportunidades, gerador de conteúdo, roadmap e chat de orientação.

## Tecnologias identificadas

- React e TypeScript
- Vite
- Express
- Google Gemini API
- Bun lockfile (`bun.lock`)

Consulte `package.json` para as dependências completas.

## Executar localmente

Requisitos: Bun instalado e uma chave Gemini válida caso queira testar os recursos que dependem da API.

```bash
bun install
cp .env.example .env
```

Edite `.env` localmente e configure `GEMINI_API_KEY`. Nunca coloque a chave no código, em arquivos versionados ou em capturas de tela.

Inicie o ambiente:

```bash
bun run dev
```

O servidor de desenvolvimento usa a porta 3000. Para gerar a versão de produção:

```bash
bun run build
bun run start
```

## Módulos identificados no código

- Painel e métricas de presença digital.
- Gestão de perfis e redes.
- Planos de ação e roadmap.
- Visão de oportunidades.
- Geração de conteúdo.
- Chat de orientação e configurações.

A presença de um módulo na interface não comprova integração real com contas externas ou atualização automática de dados.

## Dados de demonstração e limitações

O projeto inclui dados iniciais locais em `src/data/initialData.ts`. Pontuações, tendências, perfis e métricas iniciais devem ser tratados como dados de demonstração, não como analytics verificados de redes sociais.

As respostas de orientação também contêm textos de fallback e recomendações pré-escritas. Números ou promessas que apareçam nesses textos precisam de fonte verificável antes de serem apresentados como fatos.

## Segurança antes de disponibilizar publicamente

- O servidor usa `GEMINI_API_KEY` por variável de ambiente; mantenha o arquivo `.env` fora do Git.
- Nos handlers revisados não foi identificada camada de autenticação ou limitação de requisições. Não disponibilize o backend publicamente com uma chave de API real antes de implementar controles contra abuso.
- Valide tamanho e formato dos dados recebidos, erros da API e limites de uso.
- Não envie informações pessoais ou dados de contas conectadas sem consentimento e controles adequados.

## Testes

Não foi localizada uma suíte de testes automatizados no repositório. Antes de considerar o projeto pronto, crie testes para os fluxos principais, validação de entradas e tratamento de falhas da API.

## Autoria e participação

Descreva somente as partes que você implementou, adaptou ou revisou e consegue explicar. O projeto está em fase experimental; não deve ser apresentado como serviço de analytics integrado ou aconselhamento profissional validado.
