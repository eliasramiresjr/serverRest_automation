const API_URL = 'https://serverest.dev';

export interface ApiUser {
  nome: string;
  email: string;
  password: string;
  administrador: 'true' | 'false';
}

export interface ApiProduct {
  nome: string;
  preco: number;
  descricao: string;
  quantidade: number;
}

export function buildUniqueEmail(prefix = 'qa'): string {
  return `${prefix}.${Date.now()}.${Math.floor(Math.random() * 10000)}@test.com`;
}

export function createUserViaApi(overrides: Partial<ApiUser> = {}): Cypress.Chainable<ApiUser> {
  const user: ApiUser = {
    nome: overrides.nome ?? 'QA Test User',
    email: overrides.email ?? buildUniqueEmail('user'),
    password: overrides.password ?? '123456',
    administrador: overrides.administrador ?? 'false',
  };

  return cy
    .request({
      method: 'POST',
      url: `${API_URL}/usuarios`,
      body: user,
    })
    .then((response) => {
      expect(response.status).to.eq(201);
      return user;
    });
}

export function loginViaApi(email: string, password: string): Cypress.Chainable<string> {
  return cy
    .request({
      method: 'POST',
      url: `${API_URL}/login`,
      body: { email, password },
    })
    .then((response) => {
      expect(response.status).to.eq(200);
      return response.body.authorization as string;
    });
}

export function createProductViaApi(
  token: string,
  overrides: Partial<ApiProduct> = {},
): Cypress.Chainable<ApiProduct> {
  const product: ApiProduct = {
    nome: overrides.nome ?? `QA Product ${Date.now()}-${Math.floor(Math.random() * 10000)}`,
    preco: overrides.preco ?? 150,
    descricao: overrides.descricao ?? 'Automated test product description',
    quantidade: overrides.quantidade ?? 10,
  };

  return cy
    .request({
      method: 'POST',
      url: `${API_URL}/produtos`,
      headers: {
        Authorization: token,
      },
      body: product,
    })
    .then((response) => {
      expect(response.status).to.eq(201);
      return product;
    });
}

export function seedProductViaApi(overrides: Partial<ApiProduct> = {}): Cypress.Chainable<ApiProduct> {
  return createUserViaApi({ administrador: 'true' }).then((admin) =>
    loginViaApi(admin.email, admin.password).then((token) =>
      createProductViaApi(token, overrides),
    ),
  );
}
