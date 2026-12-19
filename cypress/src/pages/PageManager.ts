import { AdminPage } from './page-objects/admin/AdminPage';
import { CartPage } from './page-objects/cart/CartPage';
import { HomePage } from './page-objects/home/HomePage';
import { LoginPage } from './page-objects/login/LoginPage';
import { ProductDetailsPage } from './page-objects/product-details/ProductDetailsPage';
import { RegisterPage } from './page-objects/register/RegisterPage';
import { ShoppingListPage } from './page-objects/shopping-list/ShoppingListPage';

class PageManager {
  readonly login = new LoginPage();
  readonly register = new RegisterPage();
  readonly home = new HomePage();
  readonly productDetails = new ProductDetailsPage();
  readonly shoppingList = new ShoppingListPage();
  readonly cart = new CartPage();
  readonly admin = new AdminPage();
}

export const pages = new PageManager();
