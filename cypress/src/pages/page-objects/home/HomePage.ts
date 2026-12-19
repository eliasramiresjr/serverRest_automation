import { homeElements } from '../../page-elements/home-elements/home-elements';

export class HomePage {
  visit(): void {
    cy.visit('/home');
  }

  searchProduct(term: string): void {
    homeElements.searchInput().clear().type(term);
    homeElements.searchButton().click();
  }

  clearSearchAndSubmit(): void {
    homeElements.searchInput().clear();
    homeElements.searchButton().click();
  }

  clickLogout(): void {
    homeElements.logoutButton().click();
  }

  openProductDetails(productName: string): void {
    homeElements.detailsLinkInCard(productName).click();
  }

  addProductToList(productName: string): void {
    homeElements.addToListButtonInCard(productName).click();
  }

  validateProductListingVisible(): void {
    homeElements.productCards().should('have.length.greaterThan', 0);
  }

  validateProductCardVisible(productName: string): void {
    homeElements.productCardByName(productName).should('be.visible');
  }

  validateNoProductsFound(): void {
    homeElements.productCards().should('have.length', 0);
    homeElements.emptySearchMessage().should('be.visible');
  }
}
