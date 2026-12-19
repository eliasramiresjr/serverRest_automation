import {
  buildUniqueEmail,
  createProductViaApi,
  createUserViaApi,
  loginViaApi,
} from '../../support/api';
import { pages } from '../pages/PageManager';

describe('5. Administration of users, products, and reports', () => {
  let adminToken: string;

  beforeEach(() => {
    createUserViaApi({ nome: 'QA Admin', administrador: 'true' }).then((admin) => {
      loginViaApi(admin.email, admin.password).then((token) => {
        adminToken = token;
      });
      pages.login.visit();
      pages.login.login(admin.email, admin.password);
      cy.url().should('include', '/admin/home');
    });
  });

  const dashboardShortcuts = [
    { shortcut: 'Cadastrar Usuários', route: '/admin/cadastrarusuarios' },
    { shortcut: 'Listar Usuários', route: '/admin/listarusuarios' },
    { shortcut: 'Cadastrar Produtos', route: '/admin/cadastrarprodutos' },
    { shortcut: 'Listar Produtos', route: '/admin/listarprodutos' },
    { shortcut: 'Relatórios', route: '/admin/relatorios' },
  ];

  dashboardShortcuts.forEach(({ shortcut, route }) => {
    it(`should navigate through admin dashboard shortcut "${shortcut}" to "${route}"`, () => {
      pages.admin.clickShortcut(shortcut);
      cy.url().should('include', route);
    });
  });

  it('should register a user from the admin area', () => {
    const email = buildUniqueEmail('admin-created');

    pages.admin.visitRegisterUser();
    pages.admin.registerUser('QA Created User', email, '123456', false);

    cy.url().should('include', '/admin/listarusuarios');
    pages.admin.validateTableColumns(['Nome', 'Email', 'Senha', 'Administrador', 'Ações']);
    pages.admin.validateRowVisible(email);
  });

  it('should validate required fields in admin user registration', () => {
    pages.admin.visitRegisterUser();
    pages.admin.submitEmptyUserForm();

    pages.admin.validateAlertMessage('Nome é obrigatório');
    pages.admin.validateAlertMessage('Email é obrigatório');
    pages.admin.validateAlertMessage('Password é obrigatório');
  });

  it('should successfully register a product', () => {
    const productName = `QA Admin Product ${Date.now()}`;

    pages.admin.visitRegisterProduct();
    pages.admin.registerProduct(productName, 199, 'Admin created product', 25);

    cy.url().should('include', '/admin/listarprodutos');
    pages.admin.validateRowVisible(productName);
  });

  it('should validate required fields in product registration', () => {
    pages.admin.visitRegisterProduct();
    pages.admin.submitEmptyProductForm();

    pages.admin.validateAlertMessage('Nome é obrigatório');
    pages.admin.validateAlertMessage('Preco é obrigatório');
    pages.admin.validateAlertMessage('Descricao é obrigatório');
    pages.admin.validateAlertMessage('Quantidade é obrigatório');
  });

  it('should delete a product created by the test itself', () => {
    createProductViaApi(adminToken).then((product) => {
      pages.admin.visitListProducts();
      pages.admin.validateRowVisible(product.nome);

      pages.admin.deleteRowByText(product.nome);
      pages.admin.validateRowNotVisible(product.nome);
    });
  });

  it('should delete a user created by the test itself', () => {
    createUserViaApi({ administrador: 'false' }).then((user) => {
      pages.admin.visitListUsers();
      pages.admin.validateRowVisible(user.email);

      pages.admin.deleteRowByText(user.email);
      pages.admin.validateRowNotVisible(user.email);
    });
  });

  it('should access the under-construction reports page', () => {
    pages.admin.visitReports();
    pages.admin.validateReportsUnderConstruction();
  });
});
