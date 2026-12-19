# language: en
# BDD / Cucumber Tests - Front ServeRest (https://front.serverest.dev)
# Note: when running in Cucumber runners (e.g., Cucumber.js, Playwright, Cypress, or Java),
# it is recommended to split each "Feature:" block into its own ".feature" file.

# ==============================================================================
# 1. Authentication and session control
# ==============================================================================
@authentication @login
Feature: Authentication and session control
  As a Serverest Store user
  I want to access my account and sign out securely
  So that I can use the features according to my profile

  @smoke @security
  Scenario: Redirect to login when accessing home without authentication
    Given I am not authenticated in the application
    When I access the route "/home"
    Then I am redirected to the "/login" page
    And I see the login form

  @smoke @positive
  Scenario: Log in with a valid standard user
    Given a standard user is registered via API
    And I am on the "/login" page
    When I fill in the login with that user's email and password
    And I click "Entrar"
    Then I am redirected to the "/home" page
    And I see the store product listing

  @smoke @positive @admin
  Scenario: Log in with a valid administrator user
    Given an administrator user is registered via API
    And I am on the "/login" page
    When I fill in the login with that administrator's email and password
    And I click "Entrar"
    Then I am redirected to the "/admin/home" page
    And I see the greeting "Bem Vindo" with the administrator's name

  @regression @negative
  Scenario: Prevent login with invalid credentials
    Given I am on the "/login" page
    When I fill in the email "nonexistent@test.com" and password "InvalidPassword123"
    And I click "Entrar"
    Then I remain on the "/login" page
    And I see the alert message "Email e/ou senha inválidos"

  @regression @validation
  Scenario Outline: Validate required fields on login
    Given I am on the "/login" page
    When I fill in the email "<email>" and password "<password>"
    And I click "Entrar"
    Then I see the alert messages:
      | <message> |

    Examples:
      | email         | password | message                |
      |               |          | Email é obrigatório    |
      |               |          | Password é obrigatório |
      |               | 1234     | Email é obrigatório    |
      | user@test.com |          | Password é obrigatório |

  @regression @positive
  Scenario: Log out of the application
    Given I am authenticated as a standard user on the "/home" page
    When I click "Logout"
    Then I am redirected to the "/login" page
    And when I access the route "/home" again I am redirected to "/login"

# ==============================================================================
# 2. Public user registration
# ==============================================================================
@registration @users
Feature: Public user registration
  As a Serverest Store visitor
  I want to register on the platform
  So that I can access the store or the admin panel

  Background:
    Given I am on the "/cadastrarusuarios" page

  @smoke @positive
  Scenario: Successfully register a standard user
    When I fill in the registration form with a valid name, a dynamic unique email, and a valid password
    And I leave the option "Cadastrar como administrador?" unchecked
    And I click "Cadastrar"
    Then I see the message "Cadastro realizado com sucesso"
    And I am redirected to the "/home" page

  @smoke @positive @admin
  Scenario: Successfully register an administrator user
    When I fill in the registration form with a valid name, a dynamic unique email, and a valid password
    And I check the option "Cadastrar como administrador?"
    And I click "Cadastrar"
    Then I see the message "Cadastro realizado com sucesso"
    And I am redirected to the "/admin/home" page

  @regression @validation
  Scenario: Validate required fields on registration
    When I click "Cadastrar" without filling in the fields
    Then I see the alert messages:
      | Nome é obrigatório     |
      | Email é obrigatório    |
      | Password é obrigatório |

  @regression @negative @confirm_msg
  Scenario: Prevent registration with an already existing email
    Given a user is registered via API
    When I fill in the registration form with that user's email
    And I click "Cadastrar"
    Then I remain on the "/cadastrarusuarios" page
    And I see a message stating that the email is already in use

  @regression @navigation
  Scenario: Navigate from the registration page to the login page
    When I click "Entrar"
    Then I am redirected to the "/login" page

# ==============================================================================
# 3. Product browsing, search, and details
# ==============================================================================
@home @products @standard_user
Feature: Product browsing, search, and details
  As an authenticated standard user
  I want to search for products and view their details
  So that I can decide which items to add to my shopping list

  Background:
    Given I am authenticated as a standard user on the "/home" page

  @smoke @positive
  Scenario: Search for an existing product by name
    Given a product with a unique name is registered via API
    When I search for that product's name in the "Pesquisar Produtos" field
    And I click "Pesquisar"
    Then I see the card corresponding to the searched product

  @regression @negative
  Scenario: Display a message when no product is found
    When I search for the nonexistent term "NONEXISTENT_PRODUCT_QA_99999"
    And I click "Pesquisar"
    Then no product card is displayed
    And I see the message "Nenhum produto foi encontrado"

  @regression @positive
  Scenario: Restore product listing when searching with an empty field
    Given I filtered products by a nonexistent term
    When I clear the "Pesquisar Produtos" field
    And I click "Pesquisar"
    Then I see the product listing again

  @smoke @positive
  Scenario: View product details and return to home
    Given a product with known price, quantity, and description is registered via API
    When I access the "Detalhes" of that product
    Then I am redirected to a route starting with "/detalhesProduto/"
    And I see the product name, price formatted as "R$: <price>", quantity, and description
    When I click "Voltar"
    Then I return to the "/home" page

# ==============================================================================
# 4. Shopping List and Cart Management
# ==============================================================================
@shopping_list @cart @standard_user
Feature: Shopping List and Cart Management
  As an authenticated standard user
  I want to add products to my list, adjust quantities, and clear the list
  So that I can organize the items I intend to buy

  Background:
    Given I am authenticated as a standard user on the "/home" page
    And a product with a known unit price is registered via API

  @smoke @positive
  Scenario: Add a product to the shopping list from home
    When I click "Adicionar a lista" on that product's card
    Then I am redirected to "/minhaListaDeProdutos"
    And I see the product listed with quantity "1"
    And the displayed price equals 1 times the unit price

  @regression @positive
  Scenario: Add a product to the shopping list from the details page
    When I access the "Detalhes" of that product
    And I click "Adicionar a lista"
    Then I am redirected to "/minhaListaDeProdutos"
    And I see the product listed with quantity "1"

  @regression @positive
  Scenario: Increment quantity and recalculate item price
    Given I have added that product to the shopping list
    When I click the item's "+" button 2 times
    Then the displayed item quantity becomes "3"
    And the text displays "Total: 3"
    And the displayed price equals 3 times the unit price

  @regression @business_rule
  Scenario: Prevent quantity from being reduced below 1
    Given I have added that product to the shopping list with quantity "1"
    When I click the item's "-" button
    Then the product remains in the list with quantity "1"
    And the text continues to display "Total: 1"

  @smoke @positive
  Scenario: Clear the shopping list
    Given I have added that product to the shopping list
    When I click "Limpar Lista"
    Then I see the message "Seu carrinho está vazio"
    And the "Adicionar no carrinho" and "Limpar Lista" buttons are not visible
    When I click "Página Inicial"
    Then I return to the "/home" page

  @under_construction @navigation
  Scenario: Access the under-construction cart page
    Given I have added that product to the shopping list
    When I click "Adicionar no carrinho"
    Then I am redirected to "/carrinho"
    And I see the message "Em construção aguarde"

# ==============================================================================
# 5. Administration of users, products, and reports
# ==============================================================================
@admin
Feature: Administration of users, products, and reports
  As an authenticated administrator user
  I want to manage users and products and view reports
  So that I can administer the e-commerce platform

  Background:
    Given I am authenticated as an administrator user on the "/admin/home" page

  @smoke @navigation
  Scenario Outline: Navigate through the admin dashboard shortcuts
    When I select the "<shortcut>" shortcut on the dashboard
    Then I am redirected to the route "<route>"

    Examples:
      | shortcut           | route                    |
      | Cadastrar Usuários | /admin/cadastrarusuarios |
      | Listar Usuários    | /admin/listarusuarios    |
      | Cadastrar Produtos | /admin/cadastrarprodutos |
      | Listar Produtos    | /admin/listarprodutos    |
      | Relatórios         | /admin/relatorios        |

  @regression @positive @users
  Scenario: Register a user from the admin area
    Given I am on the "/admin/cadastrarusuarios" page
    When I fill in a valid name, a dynamic unique email, and a valid password
    And I click "Cadastrar"
    Then I am redirected to "/admin/listarusuarios"
    And the new user appears in the table with the columns "Nome", "Email", "Senha", "Administrador", and "Ações"

  @regression @validation @users
  Scenario: Validate required fields in admin user registration
    Given I am on the "/admin/cadastrarusuarios" page
    When I click "Cadastrar" without filling in the fields
    Then I see the alert messages:
      | Nome é obrigatório     |
      | Email é obrigatório    |
      | Password é obrigatório |

  @smoke @positive @products
  Scenario: Successfully register a product
    Given I am on the "/admin/cadastrarprodutos" page
    When I fill in a valid unique name, price, description, and quantity
    And I click "Cadastrar"
    Then I am redirected to "/admin/listarprodutos"
    And the new product appears in the products table

  @regression @validation @products
  Scenario: Validate required fields in product registration
    Given I am on the "/admin/cadastrarprodutos" page
    When I click "Cadastrar" without filling in the fields
    Then I see the alert messages:
      | Nome é obrigatório       |
      | Preco é obrigatório      |
      | Descricao é obrigatório  |
      | Quantidade é obrigatório |

  @regression @positive @products @confirm_msg
  Scenario: Delete a product created by the test itself
    Given a dedicated test product created via API exists
    And I am on the "/admin/listarprodutos" page
    When I click "Excluir" on that product's row
    Then the product is no longer displayed in the table

  @regression @positive @users @confirm_msg
  Scenario: Delete a user created by the test itself
    Given a dedicated test user created via API exists
    And I am on the "/admin/listarusuarios" page
    When I click "Excluir" on that user's row
    Then the user is no longer displayed in the table

  @under_construction @navigation
  Scenario: Access the under-construction reports page
    When I access the route "/admin/relatorios"
    Then I see the message "Em construção aguarde"
