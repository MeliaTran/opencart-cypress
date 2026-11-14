class RegisterPage {
  visit() {
    cy.visit("/index.php?route=account/register&language=en-gb");
  }
  fillForm({ firstName, lastName, email, password }) {
    cy.get("#input-firstname").clear().type(firstName);
    cy.get("#input-lastname").clear().type(lastName);
    cy.get("#input-email").clear().type(email);
    cy.get("#input-password").clear().type(password, { log: false });
  }
  agreePolicy() {
    cy.get("input[name='agree']").check({ force: true });
  }
  submit() {
    cy.get("#form-register button[type='submit']").click();
  }
  register(user) {
    this.visit();
    this.fillForm(user);
    this.agreePolicy();
    this.submit();
  }
}
export default new RegisterPage();
