import { loginElements } from '../../page-elements/login-elements/login-elements';

export class LoginPage {
  visit(): void {
    cy.visit('/login');
  }

  fillEmail(email: string): void {
    loginElements.email().clear().type(email);
  }

  fillPassword(password: string): void {
    loginElements.password().clear().type(password);
  }

  clickLogin(): void {
    loginElements.loginButton().click();
  }

  clickRegister(): void {
    loginElements.registerLink().click();
  }

  login(email: string, password: string): void {
    if (email) {
      this.fillEmail(email);
    }
    if (password) {
      this.fillPassword(password);
    }
    this.clickLogin();
  }

  validateLoginFormVisible(): void {
    loginElements.email().should('be.visible');
    loginElements.password().should('be.visible');
    loginElements.loginButton().should('be.visible');
  }

  validateAlertMessage(message: string): void {
    loginElements.alertMessage().should('be.visible').and('contain.text', message);
  }
}
