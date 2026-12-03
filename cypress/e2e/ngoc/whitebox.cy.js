import RegisterPage from "../../pages/RegisterPage";
import LoginPage from "../../pages/LoginPage";

/**
 * White-box (branch coverage in OpenCart source):
 * - TC-WB-F1-01: catalog/controller/account/login.php, lines 132-136 & 145-149
 *                (message: catalog/language/en-gb/account/login.php, line 22)
 * - TC-WB-F1-02: catalog/controller/account/register.php, lines 246-250
 * - TC-WB-F2-01: catalog/controller/product/search.php, lines 23-27
 */

// Must match Admin > System > Settings > Edit > Option > Account > Max Login Attempts
const MAX_ATTEMPTS = 5;

describe("White-box: branch coverage in OpenCart source", () => {
  beforeEach(() => {
    cy.clearCookies();
  });

  it("TC-WB-F1-01: Login lockout after reaching max failed attempts", () => {
    const user = {
      firstName: "Ngoc",
      lastName: "WhiteBox",
      email: `wb01_${Date.now()}@example.com`,
      password: "Test@12345",
    };

    RegisterPage.register(user);
    cy.url().should("include", "account/success");
    cy.clearCookies();

    // Branch: failed login -> increments attempt counter
    for (let i = 1; i <= MAX_ATTEMPTS; i++) {
      LoginPage.login(user.email, `Wrong@Pass${i}`);
      cy.contains("No match for E-Mail Address and/or Password").should(
        "be.visible",
      );
    }

    // Branch: attempts >= config_login_attempts within 1 hour -> blocked even with valid password
    LoginPage.login(user.email, user.password);
    cy.contains(/exceeded allowed number of login attempts/i).should(
      "be.visible",
    );
    cy.url().should("include", "account/login");
    cy.screenshot("TC-WB-F1-01_pass");
  });

  it("TC-WB-F1-02: Register without agreeing to the privacy policy (agree = false)", () => {
    const user = {
      firstName: "Ngoc",
      lastName: "WhiteBox",
      email: `wb02_${Date.now()}@example.com`,
      password: "Test@12345",
    };

    RegisterPage.visit();
    RegisterPage.fillForm(user);
    cy.get("input[name='agree']").uncheck({ force: true });
    RegisterPage.submit();

    cy.contains(/You must agree to the/i).should("be.visible");
    cy.url().should("not.include", "account/success");
    cy.screenshot("TC-WB-F1-02_pass");

    // Account should not be created
    LoginPage.login(user.email, user.password);
    cy.contains("No match for E-Mail Address and/or Password").should(
      "be.visible",
    );
  });

  it("TC-WB-F2-01: Search with and without product descriptions", () => {
    // Branch: description omitted/0 ($filter_description = 0)
    cy.visit("/index.php?route=product/search&search=Intel&language=en-gb");
    cy.contains("There is no product that matches the search criteria").should(
      "be.visible",
    );
    cy.get(".product-thumb").should("not.exist");
    cy.screenshot("TC-WB-F2-01_description_0");

    // Branch: description = 1 ($filter_description = 1)
    cy.visit(
      "/index.php?route=product/search&search=Intel&description=1&language=en-gb",
    );
    cy.get(".product-thumb").should("have.length.greaterThan", 0);
    cy.contains(".product-thumb", "MacBook").should("be.visible");
    cy.screenshot("TC-WB-F2-01_description_1");
  });
});
