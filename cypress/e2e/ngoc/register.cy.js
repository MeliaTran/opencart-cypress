import RegisterPage from "../../pages/RegisterPage";

describe("Account Registration", () => {
  let user;

  beforeEach(() => {
    cy.clearCookies();
    cy.fixture("users").then((data) => {
      user = {
        ...data.newUser,
        email: `ngoc_${Date.now()}@example.com`,
      };
    });
  });

  it("AT-03: Register a new account (timestamp email)", () => {
    RegisterPage.register(user);
    cy.url().should("include", "account/success");
    cy.contains("Your Account Has Been Created").should("be.visible");
  });

  it("AT-04: Register with an existing email", () => {
    RegisterPage.register(user);
    cy.url().should("include", "account/success");
    cy.clearCookies();
    RegisterPage.register(user);
    cy.contains("E-Mail Address is already registered").should("be.visible");
    cy.url().should("not.include", "account/success");
  });
});
