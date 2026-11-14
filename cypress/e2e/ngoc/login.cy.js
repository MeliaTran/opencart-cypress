import RegisterPage from "../../pages/RegisterPage";
import LoginPage from "../../pages/LoginPage";

describe("Đăng nhập", () => {
  let user;
  let wrongPassword;

  before(() => {
    // Tạo sẵn 1 tài khoản mới, tránh phụ thuộc dữ liệu demo bị reset
    cy.fixture("users").then((data) => {
      wrongPassword = data.wrongPassword;
      user = { ...data.newUser, email: `login_${Date.now()}@example.com` };
      RegisterPage.register(user);
      cy.url().should("include", "account/success");
    });
  });

  beforeEach(() => {
    cy.clearCookies();
    cy.clearLocalStorage();
  });

  it("AT-01: Đăng nhập hợp lệ", () => {
    LoginPage.login(user.email, user.password);
    cy.url().should("include", "account/account");
    cy.contains("My Account").should("be.visible");
  });

  it("AT-02: Đăng nhập sai mật khẩu", () => {
    LoginPage.login(user.email, wrongPassword);
    cy.contains("Warning").should("be.visible");
    cy.url().should("not.include", "customer_token");
    cy.url().should("include", "account/login");
  });
});
