class LoginPage {
  visit() {
    cy.visit("/index.php?route=account/login&language=en-gb");
  }
  fillEmail(email) {
    cy.get("#input-email").clear().type(email);
  }
  fillPassword(password) {
    cy.get("#input-password").clear().type(password, { log: false });
  }
  submit() {
    cy.get("#form-login button[type='submit']").click();
  }
  login(email, password) {
    this.visit();
    this.fillEmail(email);
    this.fillPassword(password);
    this.submit();
  }
}
export default new LoginPage();
