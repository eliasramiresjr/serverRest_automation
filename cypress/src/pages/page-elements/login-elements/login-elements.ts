export const loginElements = {
  email: () => cy.get('[data-testid="email"]'),
  password: () => cy.get('[data-testid="senha"]'),
  loginButton: () => cy.get('[data-testid="entrar"]'),
  registerLink: () => cy.get('[data-testid="cadastrar"]'),
  alertMessage: () => cy.get('.alert'),
};
