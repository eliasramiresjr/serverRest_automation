export const homeElements = {
  searchInput: () => cy.get('[data-testid="pesquisar"]'),
  searchButton: () => cy.get('[data-testid="botaoPesquisar"]'),
  logoutButton: () => cy.get('[data-testid="logout"]'),
  productCards: () => cy.get('.card'),
  productCardByName: (name: string) => cy.contains('.card', name).first(),
  addToListButtonInCard: (name: string) =>
    cy.contains('.card', name).find('[data-testid="adicionarNaLista"]').first(),
  detailsLinkInCard: (name: string) =>
    cy.contains('.card', name).find('[data-testid="product-detail-link"]').first(),
  emptySearchMessage: () => cy.contains('Nenhum produto foi encontrado'),
};
