import { buildUniqueEmail, createUserViaApi } from '../../support/api';
import { pages } from '../pages/PageManager';

describe('2. Public user registration', () => {
  beforeEach(() => {
    pages.register.visit();
  });

  it('should successfully register a standard user', () => {
    const email = buildUniqueEmail('standard');
    pages.register.interceptAutoLogin();

    pages.register.registerUser('QA Standard User', email, '123456', false);

    pages.register.validateAlertMessage('Cadastro realizado com sucesso');
    pages.register.waitForAutoLogin();
    cy.url({ timeout: 10000 }).should('include', '/home');
  });

  it('should successfully register an administrator user', () => {
    const email = buildUniqueEmail('admin');
    pages.register.interceptAutoLogin();

    pages.register.registerUser('QA Admin User', email, '123456', true);

    pages.register.validateAlertMessage('Cadastro realizado com sucesso');
    pages.register.waitForAutoLogin();
    cy.url({ timeout: 10000 }).should('include', '/admin/home');
  });

  it('should validate required fields on registration', () => {
    pages.register.clickRegister();

    pages.register.validateAlertMessage('Nome é obrigatório');
    pages.register.validateAlertMessage('Email é obrigatório');
    pages.register.validateAlertMessage('Password é obrigatório');
  });

  it('should prevent registration with an already existing email', () => {
    createUserViaApi().then((existingUser) => {
      pages.register.registerUser('Duplicate User', existingUser.email, '123456', false);

      cy.url().should('include', '/cadastrarusuarios');
      pages.register.validateAlertMessage('Este email já está sendo usado');
    });
  });

  it('should navigate from the registration page to the login page', () => {
    pages.register.clickLoginLink();
    cy.url().should('include', '/login');
  });
});
