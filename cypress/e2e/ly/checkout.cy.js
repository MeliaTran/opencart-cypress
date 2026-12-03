import ProductPage from "../../pages/ProductPage";
import CheckoutPage from "../../pages/CheckoutPage";

const IPHONE_ID = 40;

describe("Guest Checkout", () => {
  beforeEach(() => {
    cy.clearCookies(); // giỏ hàng luôn rỗng khi bắt đầu
    ProductPage.addProductToCart(IPHONE_ID);
    CheckoutPage.visit();
    CheckoutPage.chooseGuest();
  });

  it("AT-11: Checkout with missing required fields", () => {
    CheckoutPage.continueGuest(); // bấm Continue khi chưa nhập gì
    cy.get("#input-firstname").should("have.class", "is-invalid");
    cy.get("#input-lastname").should("have.class", "is-invalid");
    cy.get("#input-email").should("have.class", "is-invalid");
    cy.get("#error-firstname").should("not.be.empty");
    cy.url().should("not.include", "checkout/success");
  });

  it("AT-12: Successful Guest checkout", () => {
    const guest = {
      firstName: "Ly",
      lastName: "Tran",
      email: `ly_${Date.now()}@example.com`, // email duy nhất mỗi lần chạy
      telephone: "0900000000",
      address: "123 Test Street",
      city: "Da Nang",
      postcode: "550000",
    };

    CheckoutPage.fillGuestInfo(guest);
    CheckoutPage.agreeToTerms();
    CheckoutPage.continueGuestAndWait();
    CheckoutPage.chooseShippingMethod();
    CheckoutPage.choosePaymentMethod();
    CheckoutPage.confirmOrder();

    cy.url({ timeout: 20000 }).should("include", "checkout/success");
    cy.contains("Your order has been placed!", { timeout: 20000 }).should(
      "be.visible",
    );
    cy.screenshot("AT-12_order_success"); // ảnh nộp bài
  });
});
