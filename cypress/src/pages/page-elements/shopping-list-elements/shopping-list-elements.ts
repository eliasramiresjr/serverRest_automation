export const shoppingListElements = {
  listItemCard: (productName: string) => cy.contains('.card', productName),
  incrementButton: (productName: string) =>
    cy.contains('.card', productName).find('[data-testid="product-increase-quantity"]'),
  decrementButton: (productName: string) =>
    cy.contains('.card', productName).find('[data-testid="product-decrease-quantity"]'),
  totalQuantityText: () => cy.contains('Total:'),
  clearListButton: () => cy.get('[data-testid="limparLista"]'),
  addToCartButton: () => cy.get('[data-testid="adicionar carrinho"]'),
  homePageButton: () => cy.get('[data-testid="paginaInicial"]'),
  emptyCartMessage: () => cy.contains('Seu carrinho está vazio'),
};
