export const homeElements = {
  searchInput: () => cy.get('[data-testid="pesquisar"]'),
  searchButton: () => cy.get('[data-testid="botaoPesquisar"]'),
  logoutButton: () => cy.get('[data-testid="logout"]'),
  productCards: () => cy.get('.card'),
  productCardByName: (name: string) => cy.contains('.card', name),
  addToListButtonInCard: (name: string) =>
    cy.contains('.card', name).find('[data-testid="adicionarNaLista"]'),
  detailsLinkInCard: (name: string) =>
    cy.contains('.card', name).find('[data-testid="product-detail-link"]'),
  emptySearchMessage: () => cy.contains('Nenhum produto foi encontrado'),
};
