import ProductPage from "../../pages/ProductPage";
import CartPage, { toNumber } from "../../pages/CartPage";

const IPHONE_ID = 40;

describe("Shopping Cart", () => {
  beforeEach(() => {
    cy.clearCookies();
  });

  it("AT-08: Add a product to the cart", () => {
    ProductPage.visit(IPHONE_ID);
    ProductPage.addToCart();
    CartPage.visit();
    cy.get("#shopping-cart tbody tr").should("have.length", 1);
    CartPage.grandTotalCell()
      .invoke("text")
      .then((t) => {
        expect(toNumber(t)).to.be.greaterThan(0);
      });
  });

  it("AT-09: Update quantity in the cart", () => {
    ProductPage.addProductToCart(IPHONE_ID);
    CartPage.visit();
    CartPage.unitPriceCell()
      .invoke("text")
      .then((t) => {
        const unit = toNumber(t);
        CartPage.setQuantity(3);
        CartPage.quantityInput().should("have.value", "3");

        // Sửa lại: Dùng should để Cypress tự động đợi AJAX render xong giá mới
        CartPage.lineTotalCell().should(($td) => {
          expect(toNumber($td.text())).to.be.closeTo(unit * 3, 0.01);
        });
      });
  });

  it("AT-10: Remove a product from the cart", () => {
    ProductPage.addProductToCart(IPHONE_ID);
    CartPage.visit();
    CartPage.removeFirstItem();

    // Kiểm tra xem trong thẻ shopping-cart có chứa chữ "empty" không
    CartPage.emptyMessage().should(
      "contain.text",
      "Your shopping cart is empty!",
    );
  });
});
