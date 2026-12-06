// F5 - Product Detail & Reviews (OpenCart 4.1.0.4)
// Black Box - Cypress: BB-CY-F5-01 ... BB-CY-F5-10
import productPage from "../../pages/ProductDetailPage";

describe("F5 - Product Detail & Reviews", () => {
  const VALID_TEXT = "San pham dung nhu mo ta, giao hang nhanh.";

  beforeEach(() => {
    // Start every test with an empty cart and a fresh session
    cy.clearCookies();
  });

  it("BB-CY-F5-01: iPhone detail page shows the name and the Add to Cart button", () => {
    productPage.visit(40);
    productPage.heading.should("contain", "iPhone");
    productPage.addToCartButton.should("be.visible");
  });

  it("BB-CY-F5-02: a non-existent product shows the not-found page", () => {
    productPage.visit(99999);
    cy.contains("The page you requested cannot be found");
  });

  it("BB-CY-F5-03: adding iPhone to the cart shows the success message", () => {
    productPage.visit(40);
    productPage.addToCart();
    productPage.successAlert.should("contain", "You have added iPhone");
  });

  it('BB-CY-F5-04: Apple Cinema 30" shows required-option errors', () => {
    productPage.visit(42);
    productPage.addToCart();
    productPage.optionErrors.should("have.length.greaterThan", 0);
    productPage.optionErrors.first().should("contain", "required!");
  });

  it("BB-CY-F5-05: Canon EOS 5D shows the required Select error", () => {
    productPage.visit(30);
    productPage.addToCart();
    cy.contains("Select required!").should("be.visible");
  });

  it("BB-CY-F5-06: quantity 3 is kept in the shopping cart", () => {
    productPage.visit(40);
    productPage.setQuantity(3);
    productPage.addToCart();
    productPage.successAlert.should("be.visible");
    cy.visit("/index.php?route=checkout/cart&language=en-gb");
    cy.get("#shopping-cart input[name='quantity']")
      .first()
      .should("have.value", "3");
  });

  it("BB-CY-F5-07: a valid review is sent and waits for approval", () => {
    productPage.visit(40);
    productPage.writeReview({ author: "Ly Tran", text: VALID_TEXT, rating: 4 });
    productPage.successAlert.should("contain", "Thank you for your review");
  });

  it("BB-CY-F5-08: reviewer name shorter than 3 characters shows an error", () => {
    productPage.visit(40);
    productPage.writeReview({
      author: "Ab",
      text: "Noi dung danh gia du dai hon 25 ky tu.",
      rating: 5,
    });
    productPage.authorError.should("contain", "between 3 and 25 characters");
  });

  it("BB-CY-F5-09: review text shorter than 25 characters shows an error", () => {
    productPage.visit(40);
    productPage.writeReview({ author: "Ly Tran", text: "Qua ngan", rating: 3 });
    productPage.textError.should("contain", "between 25 and 1000 characters");
  });

  it("BB-CY-F5-10: sending a review without a rating shows an error", () => {
    productPage.visit(40);
    productPage.writeReview({
      author: "Ly Tran",
      text: "Noi dung danh gia du dai hon 25 ky tu.",
      rating: null,
    });
    productPage.ratingError.should(
      "contain",
      "Please select a review rating!"
    );
  });
});