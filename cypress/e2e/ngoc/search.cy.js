import SearchPage from "../../pages/SearchPage";

describe("Product Search", () => {
  let data;

  before(() => {
    cy.fixture("search").then((d) => (data = d));
  });

  beforeEach(() => {
    SearchPage.visitHome();
  });

  it("AT-05: Search for a valid product", () => {
    SearchPage.search(data.valid);
    cy.url().should("include", "product/search");
    SearchPage.resultItems().should("have.length.greaterThan", 0);
    SearchPage.resultItems().first().should("contain.text", data.valid);
  });

  it("AT-06: Search with a non-existent keyword", () => {
    SearchPage.search(data.invalid);
    cy.contains("There is no product that matches the search criteria").should(
      "be.visible",
    );
    SearchPage.resultItems().should("not.exist");
  });
});
