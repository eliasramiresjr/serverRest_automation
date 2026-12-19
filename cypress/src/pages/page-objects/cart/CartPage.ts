import { cartElements } from '../../page-elements/cart-elements/cart-elements';

export class CartPage {
  validateUnderConstructionMessage(): void {
    cartElements.underConstructionMessage().should('be.visible');
  }
}
