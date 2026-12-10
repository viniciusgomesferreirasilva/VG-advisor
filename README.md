# VG Advisor

An experimental career-guidance web application with a React and TypeScript interface and a server integration with Google Gemini.

> **Status: experimental. Not ready for public deployment with real user data.**

## Technologies

React, TypeScript, Vite, Express, and Google Gemini. See `package.json` for the dependency list.

## Run locally

1. Install Node.js and npm.
2. Copy `.env.example` to `.env` and configure `GEMINI_API_KEY`.
3. Install dependencies with `npm install`.
4. Start development mode with `npm run dev`.
5. Open the local address shown in the terminal.

Build with `npm run build`; start the compiled server with `npm run start`.

Never commit API keys or real user information.

## Modules and demonstration data

The interface includes areas for profile organization, action planning, opportunities, content drafting, and an advisor chat. The presence of a screen or module does not prove that it is connected to an external account or live data source.

Initial metrics, profile scores, and sample content must be treated as demonstration data unless independently verified.

## Security and privacy limitations

The current server implementation needs a dedicated security review before public deployment. In particular, verify authentication and authorization requirements, request rate limiting, input-size and schema validation, error handling, and safe handling of personal data sent to the AI provider.

Do not use real personal, employment, financial, or other sensitive information while these controls remain unverified. The presence of an `.env.example` file does not mean the application is production-secure.

## Quality checks

GitHub Actions runs the TypeScript check and production build on relevant pushes and pull requests. There is not yet a dedicated automated test suite for server routes or input validation.

## Screenshots

Add current screenshots under `docs/screenshots/` only after confirming that they contain no private information and may be shared.

## Learning and authorship

Use this repository to document what I understand about React components, TypeScript, API routes, and AI-service integration. Describe only the parts I implemented, reviewed, and can explain.

## Next steps

- Complete the security review and implement required protections.
- Add tests for server routes and validation.
- Verify AI responses and fallback content do not present assumptions or unsupported statistics as facts.
- Document data handling and user-facing limitations.
- Add a reproducible demonstration using fictional test data only.
