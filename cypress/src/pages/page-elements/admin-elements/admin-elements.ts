export const adminElements = {
  greetingTitle: () => cy.get('h1'),
  shortcutLink: (label: string) => cy.contains('a, button', label),

  // User registration (admin)
  userNameInput: () => cy.get('[data-testid="nome"]'),
  userEmailInput: () => cy.get('[data-testid="email"]'),
  userPasswordInput: () => cy.get('[data-testid="password"]'),
  userAdminCheckbox: () => cy.get('[data-testid="checkbox"]'),
  registerUserButton: () => cy.get('[data-testid="cadastrarUsuario"]'),

  // Product registration (admin)
  productNameInput: () => cy.get('[data-testid="nome"]'),
  productPriceInput: () => cy.get('[data-testid="preco"]'),
  productDescriptionInput: () => cy.get('[data-testid="descricao"]'),
  productQuantityInput: () => cy.get('[data-testid="quantity"]'),
  registerProductButton: () => cy.get('[data-testid="cadastarProdutos"]'),

  // Shared table & alerts
  tableHeaders: () => cy.get('table thead th'),
  tableRowByText: (text: string) => cy.contains('table tbody tr', text),
  deleteButtonInRow: (text: string) =>
    cy.contains('table tbody tr', text).contains('button', 'Excluir'),
  alertMessage: () => cy.get('.alert'),
  reportsUnderConstructionMessage: () => cy.contains('Em construção aguarde'),
};
