# ServeRest Automation (Cypress + TypeScript + POM)

Projeto de automação de testes End-to-End (E2E) desenvolvido para **conhecimento pessoal, prática contínua e demonstração em portfólio** na área de **QA Engineering / Test Automation**, tendo como aplicação alvo o **Front ServeRest** (`https://front.serverest.dev`).

O repositório foi estruturado com foco em **manutenibilidade, escalabilidade, isolamento de massa de dados e boas práticas de engenharia de software**, servindo como vitrine técnica de arquitetura de testes automatizados.

## Tecnologias Utilizadas

- **Cypress (`^16.6.0`)**: Framework principal para testes E2E, escolhido pela velocidade de execução, *auto-waiting* nativo, interceptação/chamadas HTTP e diagnóstico visual com captura automática de screenshots em falhas (`screenshotOnRunFailure: true`).
- **TypeScript (`^5.7.3`)**: Configurado em modo estrito (`strict: true` e `noEmit: true`) para garantir segurança de tipos, autocomplete e contratos bem definidos entre Page Objects, seletores e helpers de API.
- **ServeRest REST API (`https://serverest.dev`)**: Utilizada via `cy.request()` para preparação rápida e determinística de massa de dados (usuários, tokens de autenticação e produtos).
- **Mochawesome (`mochawesome`, `mochawesome-merge`, `mochawesome-report-generator`)**: Pipeline de geração e consolidação de relatórios de execução em JSON e HTML.
- **Fluxos Assistidos por IA (`.gemini/`)**: Configuração de agente executor/analisador de falhas ([test-runner.md](.gemini/agents/test-runner.md)) e skill de revisão arquitetural pré-commit ([code-review/SKILL.md](.gemini/skills/code-review/SKILL.md)).

## Metodologias e Boas Práticas

- **Page Object Model (POM) em Camadas**: Separação rigorosa entre mapeamento de seletores (`page-elements/`), ações e validações de negócio (`page-objects/`), fachada centralizada (`PageManager.ts`) e specs de teste (`tests/`).
- **Especificação Orientada a Comportamento (BDD / Gherkin)**: Documentação funcional dos fluxos críticos em [app.feature](app.feature), conectando critérios de aceite aos cenários automatizados.
- **API-First Test Data Seeding & Isolamento de Testes**: Criação dinâmica de dados únicos (`buildUniqueEmail`, `createUserViaApi`, `seedProductViaApi`) antes dos testes de UI, garantindo independência entre cenários, menor tempo de execução e redução de *flakiness*.
- **Qualidade Contínua e Governança de Código**: Validação de tipagem estática (`npm run typecheck`) e verificação das fronteiras arquiteturais antes de cada commit.

## Arquitetura

```text
cypress/
├── results/
├── screenshots/
├── src/
│   ├── pages/
│   │   ├── PageManager.ts
│   │   ├── page-elements/
│   │   │   ├── admin-elements/admin-elements.ts
│   │   │   ├── cart-elements/cart-elements.ts
│   │   │   ├── home-elements/home-elements.ts
│   │   │   ├── login-elements/login-elements.ts
│   │   │   ├── product-details-elements/product-details-elements.ts
│   │   │   ├── register-elements/register-elements.ts
│   │   │   └── shopping-list-elements/shopping-list-elements.ts
│   │   └── page-objects/
│   │       ├── admin/AdminPage.ts
│   │       ├── cart/CartPage.ts
│   │       ├── home/HomePage.ts
│   │       ├── login/LoginPage.ts
│   │       ├── product-details/ProductDetailsPage.ts
│   │       ├── register/RegisterPage.ts
│   │       └── shopping-list/ShoppingListPage.ts
│   └── tests/
│       ├── admin.cy.ts
│       ├── home.cy.ts
│       ├── login.cy.ts
│       ├── register.cy.ts
│       └── shopping-list.cy.ts
└── support/
    ├── api.ts
    └── e2e.ts
```

- **`page-elements/`**: mapeia apenas os seletores do DOM (sem cliques, digitação ou asserções).
- **`page-objects/`**: encapsula ações do usuário e validações de negócio consumindo os seletores.
- **`PageManager.ts`**: centraliza o acesso aos Page Objects por meio da instância compartilhada `pages`.
- **`tests/`**: organiza os cenários de teste chamando apenas os métodos expostos por `pages`.
- **`support/api.ts`**: fornece helpers tipados para criação e seed de massa de dados via API (`https://serverest.dev`).

Para mais detalhes, consulte [architecture.md](.gemini/docs/architecture.md).

## Como executar

```bash
npm install
npm run typecheck
npm run cy:open      # modo interativo
npm run cy:run       # modo headless (gera relatórios em cypress/results/)
```

## Relatórios (Mochawesome)

```bash
npm run report:merge # consolida os JSONs em cypress/results/mochawesome.json
npm run report:html  # gera o relatório HTML em cypress/results/html
```
