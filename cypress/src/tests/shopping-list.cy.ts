import { ApiProduct, createUserViaApi, seedProductViaApi } from '../../support/api';
import { pages } from '../pages/PageManager';

describe('4. Shopping List and Cart Management', () => {
  let product: ApiProduct;

  beforeEach(() => {
    createUserViaApi({ administrador: 'false' }).then((user) => {
      pages.login.visit();
      pages.login.login(user.email, user.password);
      cy.url().should('include', '/home');
    });

    seedProductViaApi({ preco: 120 }).then((seeded) => {
      product = seeded;
      pages.home.visit();
      pages.home.searchProduct(product.nome);
    });
  });

  it('should add a product to the shopping list from home', () => {
    pages.home.addProductToList(product.nome);

    cy.url().should('include', '/minhaListaDeProdutos');
    pages.shoppingList.validateItemQuantityAndPrice(product.nome, 1, product.preco);
  });

  it('should add a product to the shopping list from the details page', () => {
    pages.home.openProductDetails(product.nome);
    pages.productDetails.clickAddToList();

    cy.url().should('include', '/minhaListaDeProdutos');
    pages.shoppingList.validateItemQuantityAndPrice(product.nome, 1, product.preco);
  });

  it('should increment quantity and recalculate item price', () => {
    pages.home.addProductToList(product.nome);
    pages.shoppingList.incrementProductQuantity(product.nome, 2);

    pages.shoppingList.validateItemQuantityAndPrice(product.nome, 3, product.preco);
    pages.shoppingList.validateTotalQuantity(3);
  });

  it('should prevent quantity from being reduced below 1', () => {
    pages.home.addProductToList(product.nome);
    pages.shoppingList.decrementProductQuantity(product.nome);

    pages.shoppingList.validateItemQuantityAndPrice(product.nome, 1, product.preco);
    pages.shoppingList.validateTotalQuantity(1);
  });

  it('should clear the shopping list and return to home', () => {
    pages.home.addProductToList(product.nome);
    pages.shoppingList.clickClearList();

    pages.shoppingList.validateEmptyListState();
    pages.shoppingList.clickHomePage();
    cy.url().should('include', '/home');
  });

  it('should access the under-construction cart page', () => {
    pages.home.addProductToList(product.nome);
    pages.shoppingList.clickAddToCart();

    cy.url().should('include', '/carrinho');
    pages.cart.validateUnderConstructionMessage();
  });
});
