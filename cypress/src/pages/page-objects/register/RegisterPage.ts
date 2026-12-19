import { registerElements } from '../../page-elements/register-elements/register-elements';

export class RegisterPage {
  visit(): void {
    cy.visit('/cadastrarusuarios');
  }

  fillName(name: string): void {
    registerElements.name().clear().type(name);
  }

  fillEmail(email: string): void {
    registerElements.email().clear().type(email);
  }

  fillPassword(password: string): void {
    registerElements.password().clear().type(password);
  }

  setAdminCheckbox(isAdmin: boolean): void {
    if (isAdmin) {
      registerElements.adminCheckbox().check();
    } else {
      registerElements.adminCheckbox().uncheck();
    }
  }

  clickRegister(): void {
    registerElements.registerButton().click();
  }

  clickLoginLink(): void {
    registerElements.loginLink().click();
  }

  registerUser(name: string, email: string, password: string, isAdmin = false): void {
    this.fillName(name);
    this.fillEmail(email);
    this.fillPassword(password);
    this.setAdminCheckbox(isAdmin);
    this.clickRegister();
  }

  validateAlertMessage(message: string): void {
    registerElements.alertMessage().should('be.visible').and('contain.text', message);
  }
}
