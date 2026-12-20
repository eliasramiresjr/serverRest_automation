import { adminElements } from '../../page-elements/admin-elements/admin-elements';

export class AdminPage {
  visitHome(): void {
    cy.visit('/admin/home');
  }

  visitRegisterUser(): void {
    cy.visit('/admin/cadastrarusuarios');
  }

  visitListUsers(): void {
    cy.visit('/admin/listarusuarios');
  }

  visitRegisterProduct(): void {
    cy.visit('/admin/cadastrarprodutos');
  }

  visitListProducts(): void {
    cy.visit('/admin/listarprodutos');
  }

  visitReports(): void {
    cy.visit('/admin/relatorios');
  }

  clickShortcut(label: string): void {
    adminElements.shortcutLink(label).click();
  }

  validateGreeting(adminName: string): void {
    const escapedName = adminName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    adminElements
      .greetingTitle()
      .should('be.visible')
      .and(($el) => {
        expect($el.text()).to.match(new RegExp(`Bem Vindo\\s+${escapedName}`));
      });
  }

  registerUser(name: string, email: string, password: string, isAdmin = false): void {
    adminElements.userNameInput().clear().type(name);
    adminElements.userEmailInput().clear().type(email);
    adminElements.userPasswordInput().clear().type(password);
    if (isAdmin) {
      adminElements.userAdminCheckbox().check();
    }
    adminElements.registerUserButton().click();
  }

  submitEmptyUserForm(): void {
    adminElements.registerUserButton().click();
  }

  registerProduct(name: string, price: number, description: string, quantity: number): void {
    adminElements.productNameInput().clear().type(name);
    adminElements.productPriceInput().clear().type(String(price));
    adminElements.productDescriptionInput().clear().type(description);
    adminElements.productQuantityInput().clear().type(String(quantity));
    adminElements.registerProductButton().click();
  }

  submitEmptyProductForm(): void {
    adminElements.registerProductButton().click();
  }

  deleteRowByText(text: string): void {
    adminElements.deleteButtonInRow(text).click();
  }

  validateTableColumns(columns: string[]): void {
    columns.forEach((col) => {
      adminElements.tableHeaders().should('contain.text', col);
    });
  }

  validateRowVisible(text: string): void {
    adminElements.tableRowByText(text).should('be.visible');
  }

  validateRowNotVisible(text: string): void {
    adminElements.tableRowByText(text).should('not.exist');
  }

  validateAlertMessage(message: string): void {
    adminElements.alertMessage().should('be.visible').and('contain.text', message);
  }

  validateReportsUnderConstruction(): void {
    adminElements.reportsUnderConstructionMessage().should('be.visible');
  }
}
