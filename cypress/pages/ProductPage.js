// Page Object for the Product detail page (OpenCart 4.1.0.4).
// Used to add a product to the cart (AT-08 to AT-12).
class ProductPage {
  // Open the detail page of the product with the given id
  visit(id) {
    cy.visit(`/index.php?route=product/product&language=en-gb&product_id=${id}`);
  }

  // Click "Add to Cart" and wait for the confirmation alert to appear
  addToCart() {
    cy.get("#button-cart").click();
    cy.get("#alert").should("be.visible");
  }

  // Shortcut: open the product page and add it to the cart
  addProductToCart(id) {
    this.visit(id);
    this.addToCart();
  }
}

export default new ProductPage();