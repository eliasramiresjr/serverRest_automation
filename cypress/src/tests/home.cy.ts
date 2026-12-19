import { createUserViaApi, seedProductViaApi } from '../../support/api';
import { pages } from '../pages/PageManager';

describe('3. Product browsing, search, and details', () => {
  beforeEach(() => {
    createUserViaApi({ administrador: 'false' }).then((user) => {
      pages.login.visit();
      pages.login.login(user.email, user.password);
      cy.url().should('include', '/home');
    });
  });

  it('should search for an existing product by name', () => {
    seedProductViaApi().then((product) => {
      pages.home.visit();
      pages.home.searchProduct(product.nome);
      pages.home.validateProductCardVisible(product.nome);
    });
  });

  it('should display a message when no product is found', () => {
    pages.home.searchProduct('NONEXISTENT_PRODUCT_QA_99999');
    pages.home.validateNoProductsFound();
  });

  it('should restore product listing when searching with an empty field', () => {
    pages.home.searchProduct('NONEXISTENT_PRODUCT_QA_99999');
    pages.home.validateNoProductsFound();

    pages.home.clearSearchAndSubmit();
    pages.home.validateProductListingVisible();
  });

  it('should view product details and return to home', () => {
    seedProductViaApi({
      preco: 250,
      quantidade: 15,
      descricao: 'Detailed QA test product',
    }).then((product) => {
      pages.home.visit();
      pages.home.searchProduct(product.nome);
      pages.home.openProductDetails(product.nome);

      cy.url().should('include', '/detalhesProduto/');
      pages.productDetails.validateDetails(
        product.nome,
        product.preco,
        product.quantidade,
        product.descricao,
      );

      pages.productDetails.clickBack();
      cy.url().should('include', '/home');
    });
  });
});
