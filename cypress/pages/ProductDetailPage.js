// Page Object for the product detail page and its review form (OpenCart 4.1.0.4).
// Used by BB-CY-F5-01 ... BB-CY-F5-10.

class ProductDetailPage {
  // Open a product page by id; allow error status codes so the 404 page can be tested
  visit(productId) {
    cy.visit(
      `/index.php?route=product/product&language=en-gb&product_id=${productId}`,
      { failOnStatusCode: false }
    );
  }

  get heading() {
    return cy.get("h1");
  }

  get addToCartButton() {
    return cy.get("#button-cart");
  }

  setQuantity(value) {
    cy.get("#input-quantity").clear().type(String(value));
  }

  addToCart() {
    this.addToCartButton.click();
  }

  get successAlert() {
    return cy.get("#alert .alert-success");
  }

  // Visible error messages of required options (ids start with "error-option-")
  get optionErrors() {
    return cy.get('[id^="error-option-"]').filter(":visible");
  }

  // ----- Review form -----
  openReviewTab() {
    cy.get('a[href="#tab-review"]').click();
  }

  typeAuthor(name) {
    cy.get("#input-author").clear().type(name);
  }

  typeReview(text) {
    cy.get("#input-text").clear().type(text);
  }

  selectRating(value) {
    cy.get(`input[name="rating"][value="${value}"]`).check({ force: true });
  }

  submitReview() {
    cy.get("#button-review").click();
  }

  // Fill and send the review form; rating = null means "do not select a rating"
  writeReview({ author, text, rating }) {
    this.openReviewTab();
    this.typeAuthor(author);
    this.typeReview(text);
    if (rating !== null && rating !== undefined) {
      this.selectRating(rating);
    }
    this.submitReview();
  }

  get authorError() {
    return cy.get("#error-author");
  }

  get textError() {
    return cy.get("#error-text");
  }

  get ratingError() {
    return cy.get("#error-rating");
  }
}

export default new ProductDetailPage();