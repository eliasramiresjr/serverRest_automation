import { shoppingListElements } from '../../page-elements/shopping-list-elements/shopping-list-elements';

export class ShoppingListPage {
  incrementProductQuantity(productName: string, times = 1): void {
    for (let i = 0; i < times; i += 1) {
      shoppingListElements.incrementButton(productName).click();
    }
  }

  decrementProductQuantity(productName: string): void {
    shoppingListElements.decrementButton(productName).click();
  }

  clickClearList(): void {
    shoppingListElements.clearListButton().click();
  }

  clickAddToCart(): void {
    shoppingListElements.addToCartButton().click();
  }

  clickHomePage(): void {
    shoppingListElements.homePageButton().click();
  }

  validateItemQuantityAndPrice(productName: string, quantity: number, unitPrice: number): void {
    shoppingListElements
      .listItemCard(productName)
      .should('be.visible')
      .and('contain.text', String(quantity))
      .and('contain.text', String(quantity * unitPrice));
  }

  validateTotalQuantity(total: number): void {
    shoppingListElements.totalQuantityText().should('contain.text', `Total: ${total}`);
  }

  validateEmptyListState(): void {
    shoppingListElements.emptyCartMessage().should('be.visible');
    shoppingListElements.addToCartButton().should('not.exist');
    shoppingListElements.clearListButton().should('not.exist');
  }
}
