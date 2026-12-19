export const productDetailsElements = {
  productName: () => cy.get('[data-testid="product-detail-name"]'),
  productPrice: () => cy.contains(/R\$:\s*\d+/),
  productQuantity: () => cy.contains(/Quantidade:/i),
  productDescription: () => cy.contains(/Descrição:/i),
  addToListButton: () => cy.get('[data-testid="adicionarNaLista"]'),
  backButton: () => cy.get('[data-testid="voltarHome"]'),
};
