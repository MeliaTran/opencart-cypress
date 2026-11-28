// Page Object for the Shopping Cart page (OpenCart 4.1.0.4).
// Used by AT-08 (add to cart), AT-09 (update quantity), AT-10 (remove item).
import { toNumber } from "./utils";

class CartPage {
  // Open the shopping cart page
  visit() {
    cy.visit("/index.php?route=checkout/cart&language=en-gb");
  }

  // Quantity input of the first item in the cart
  quantityInput() {
    return cy.get("#shopping-cart input[name='quantity']").first();
  }

  // Change the quantity, then click the update button (cart.edit) of the first item
  setQuantity(qty) {
    this.quantityInput().clear().type(String(qty));
    cy.get('button[formaction*="cart.edit"]').first().click({ force: true });
  }

  // Remove the first item; the remove control can be a button or a link containing cart.remove
  removeFirstItem() {
    cy.get('#shopping-cart [formaction*="cart.remove"], #shopping-cart a[href*="cart.remove"]')
      .first()
      .click({ force: true });
  }

  // Unit price cell of the first row
  unitPriceCell() {
    return cy.get("#shopping-cart tbody tr").first().find("td.text-end").eq(0);
  }

  // Line total cell of the first row (unit price x quantity)
  lineTotalCell() {
    return cy.get("#shopping-cart tbody tr").first().find("td.text-end").eq(1);
  }

  // Last total cell of the cart (grand total)
  grandTotalCell() {
    return cy.get("#checkout-total tr").last().find("td").last();
  }

  // Returns the cart container so tests can check the empty state
  // (instead of searching for a specific text line)
  emptyMessage() {
    return cy.get("#shopping-cart");
  }
}

export default new CartPage();
// Re-export the price helper so tests can import it together with CartPage
export { toNumber };