import { productDetailsElements } from '../../page-elements/product-details-elements/product-details-elements';

export class ProductDetailsPage {
  clickAddToList(): void {
    productDetailsElements.addToListButton().click();
  }

  clickBack(): void {
    productDetailsElements.backButton().click();
  }

  validateDetails(name: string, price: number, quantity: number, description: string): void {
    productDetailsElements.productName().should('contain.text', name);
    productDetailsElements.productPrice().should('contain.text', `R$: ${price}`);
    productDetailsElements.productQuantity().should('contain.text', String(quantity));
    productDetailsElements.productDescription().should('contain.text', description);
  }
}
