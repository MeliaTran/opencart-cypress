// Page Object cho trang Checkout (OpenCart 4.1.0.4)
// Luồng Guest: nhập thông tin -> Continue -> chọn vận chuyển -> chọn thanh toán -> xác nhận.
// Sau mỗi bước, OpenCart tự tải lại khối "Confirm Order" (và giỏ hàng trên header) bằng AJAX.
// Nếu bấm bước kế khi các request này chưa xong thì session bị ghi đè và server báo lỗi,
// nên mỗi bước đều đánh dấu nội dung cũ rồi chờ nội dung mới thay thế (markStale/waitFresh).
class CheckoutPage {
  visit() {
    cy.visit("/index.php?route=checkout/checkout&language=en-gb");
  }

  // Đánh dấu nội dung hiện tại của một khối; khi khối được tải lại, dấu này biến mất
  markStale(selector) {
    cy.get(selector).then(($el) => {
      $el.children().first().attr("data-old", "1");
    });
  }

  // Chờ khối được tải lại xong (nội dung cũ đã bị thay)
  waitFresh(selector) {
    cy.get(`${selector} [data-old]`, { timeout: 15000 }).should("not.exist");
  }

  chooseGuest() {
    cy.get("#input-guest").check({ force: true });
  }

  fillGuestInfo(d) {
    cy.get("#input-firstname").clear().type(d.firstName);
    cy.get("#input-lastname").clear().type(d.lastName);
    cy.get("#input-email").clear().type(d.email);

    // Ô điện thoại chỉ có khi cửa hàng bật hiển thị
    cy.get("body").then(($b) => {
      if ($b.find("#input-telephone").length) {
        cy.get("#input-telephone").clear().type(d.telephone || "0900000000");
      }
    });

    cy.get("#input-shipping-address-1").clear().type(d.address);
    cy.get("#input-shipping-city").clear().type(d.city);
    cy.get("#input-shipping-postcode").clear().type(d.postcode);

    // Chờ danh sách Region/State tải xong rồi chọn mục đầu tiên
    cy.get("#input-shipping-zone option").should("have.length.greaterThan", 1);
    cy.get("#input-shipping-zone").select(1);
  }

  // Dùng cho AT-11: bấm Continue khi chưa nhập gì (không chờ thành công)
  continueGuest() {
    cy.get("#button-register").click();
  }

  // Bật công tắc đồng ý điều khoản (nằm ở khối Payment Method, nếu cửa hàng có bật)
  agreeToTerms() {
    cy.get("body").then(($b) => {
      if ($b.find("#input-checkout-agree").length) {
        this.markStale("#checkout-confirm");
        cy.get("#input-checkout-agree").check({ force: true });
        cy.get("#input-checkout-agree").should("be.checked");
        this.waitFresh("#checkout-confirm");
      }
    });
  }

  // Dùng cho AT-12: bấm Continue, chờ thông báo thành công và khối xác nhận tải lại xong
  continueGuestAndWait() {
    this.markStale("#checkout-confirm");
    cy.get("#button-register").click();
    cy.get("#alert .alert-success", { timeout: 10000 }).should("be.visible");
    this.waitFresh("#checkout-confirm");
  }

  chooseShippingMethod() {
    cy.get("#button-shipping-methods").click();
    cy.get("#modal-shipping input[name='shipping_method']", { timeout: 10000 })
      .first()
      .check({ force: true });

    this.markStale("#checkout-confirm");
    this.markStale("#cart");
    cy.get("#button-shipping-method").click();

    // Server lưu xong thì ô "Shipping Method" được điền tên phương thức
    cy.get("#input-shipping-method", { timeout: 10000 }).should("not.have.value", "");
    cy.get("#modal-shipping").should("not.be.visible");
    cy.get(".modal-backdrop").should("not.exist");
    this.waitFresh("#checkout-confirm");
    this.waitFresh("#cart");
  }

  choosePaymentMethod() {
    cy.get("#button-payment-methods").click();
    cy.get("#modal-payment input[name='payment_method']", { timeout: 10000 })
      .first()
      .check({ force: true });

    this.markStale("#checkout-confirm");
    cy.get("#button-payment-method").click();

    cy.get("#input-payment-method", { timeout: 10000 }).should("not.have.value", "");
    cy.get("#modal-payment").should("not.be.visible");
    cy.get(".modal-backdrop").should("not.exist");
    this.waitFresh("#checkout-confirm");
  }

  confirmOrder() {
    cy.get("#button-confirm", { timeout: 10000 })
      .should("be.visible")
      .and("not.be.disabled")
      .click();
  }
}
export default new CheckoutPage();