# ServeRest Automation (Cypress + TypeScript + POM)

Projeto de automação E2E para o **Front ServeRest** (`https://front.serverest.dev`), estruturado com **Cypress + TypeScript** seguindo o padrão **Page Object Model (POM)** descrito em `exemplo_cypress_pom_cliques.pdf`.

## Arquitetura

```text
cypress/
├── src/
│   ├── pages/
│   │   ├── PageManager.ts
│   │   ├── page-elements/
│   │   │   ├── home-elements/home-elements.ts
│   │   │   ├── login-elements/login-elements.ts
│   │   │   └── register-elements/register-elements.ts
│   │   └── page-objects/
│   │       ├── home/HomePage.ts
│   │       ├── login/LoginPage.ts
│   │       └── register/RegisterPage.ts
│   └── tests/
│       ├── home.cy.ts
│       ├── login.cy.ts
│       └── register.cy.ts
└── support/
    └── e2e.ts
```

- **`page-elements/`**: mapeia apenas os seletores do DOM (sem cliques, digitação ou asserções).
- **`page-objects/`**: encapsula ações do usuário e validações de negócio consumindo os seletores.
- **`PageManager.ts`**: centraliza o acesso aos Page Objects por meio da instância compartilhada `pages`.
- **`tests/`**: organiza os cenários de teste chamando apenas os métodos expostos por `pages`.

## Como executar

```bash
npm install
npm run typecheck
npm run cy:open   # modo interativo
npm run cy:run    # modo headless
```
