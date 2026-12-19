import { createUserViaApi } from '../../support/api';
import { pages } from '../pages/PageManager';

describe('1. Authentication and session control', () => {
  it('should redirect to login when accessing home without authentication', () => {
    cy.visit('/home');

    cy.url().should('include', '/login');
    pages.login.validateLoginFormVisible();
  });

  it('should log in with a valid standard user', () => {
    createUserViaApi({ administrador: 'false' }).then((user) => {
      pages.login.visit();
      pages.login.login(user.email, user.password);

      cy.url().should('include', '/home');
      pages.home.validateProductListingVisible();
    });
  });

  it('should log in with a valid administrator user', () => {
    createUserViaApi({ nome: 'QA Admin User', administrador: 'true' }).then((admin) => {
      pages.login.visit();
      pages.login.login(admin.email, admin.password);

      cy.url().should('include', '/admin/home');
      pages.admin.validateGreeting(admin.nome);
    });
  });

  it('should prevent login with invalid credentials', () => {
    pages.login.visit();
    pages.login.fillEmail('nonexistent@test.com');
    pages.login.fillPassword('InvalidPassword123');
    pages.login.clickLogin();

    cy.url().should('include', '/login');
    pages.login.validateAlertMessage('Email e/ou senha inválidos');
  });

  const requiredFieldExamples = [
    { email: '', password: '', message: 'Email é obrigatório' },
    { email: '', password: '', message: 'Password é obrigatório' },
    { email: '', password: '1234', message: 'Email é obrigatório' },
    { email: 'user@test.com', password: '', message: 'Password é obrigatório' },
  ];

  requiredFieldExamples.forEach(({ email, password, message }) => {
    it(`should validate required fields on login (email="${email}", password="${password}") -> "${message}"`, () => {
      pages.login.visit();
      pages.login.login(email, password);

      pages.login.validateAlertMessage(message);
    });
  });

  it('should log out of the application and protect /home afterwards', () => {
    createUserViaApi({ administrador: 'false' }).then((user) => {
      pages.login.visit();
      pages.login.login(user.email, user.password);
      cy.url().should('include', '/home');

      pages.home.clickLogout();
      cy.url().should('include', '/login');

      cy.visit('/home');
      cy.url().should('include', '/login');
    });
  });
});
