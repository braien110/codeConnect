# React + Vite

## Testes automatizados de acessibilidade

Instale o navegador headless uma vez com `pnpm --dir apps/web exec playwright install chromium-headless-shell`. Depois execute `pnpm web test:a11y` na raiz do repositório.

Os testes usam Chromium e axe-core nas telas de login e cadastro, nos estados inicial e de erro de validação, em tamanhos desktop e mobile. As regras incluem os critérios automatizáveis de WCAG 2.0, 2.1 e 2.2 nos níveis A e AA. Falhas confirmadas fazem o comando terminar com erro. O relatório HTML fica em `apps/web/playwright-report/index.html`, com um anexo JSON por teste para violações e itens inconclusivos.

A ausência de falhas automáticas não comprova conformidade WCAG AA. Revise os itens inconclusivos e faça testes manuais de teclado, leitor de tela, zoom/reflow e demais critérios que o axe não consegue verificar sozinho.

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.
