export const registerElements = {
  name: () => cy.get('[data-testid="nome"]'),
  email: () => cy.get('[data-testid="email"]'),
  password: () => cy.get('[data-testid="password"]'),
  adminCheckbox: () => cy.get('[data-testid="checkbox"]'),
  registerButton: () => cy.get('[data-testid="cadastrar"]'),
  loginLink: () => cy.get('[data-testid="entrar"]'),
  alertMessage: () => cy.get('.alert'),
};
