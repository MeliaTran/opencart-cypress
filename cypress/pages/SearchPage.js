class SearchPage {
  visitHome() {
    cy.visit("/");
  }
  search(keyword) {
    cy.get("input[name='search']").first().clear().type(`${keyword}{enter}`);
  }
  resultItems() {
    return cy.get(".product-thumb");
  }
}
export default new SearchPage();
