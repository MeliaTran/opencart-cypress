import CategoryPage from "../../pages/CategoryPage";

describe("Product Sorting", () => {
  beforeEach(() => {
    CategoryPage.visit();
  });

  it("AT-07: Sort products by price", () => {
    CategoryPage.sortBy("Price (Low > High)");
    cy.url().should("include", "sort=p.price").and("include", "order=ASC");
    CategoryPage.getPrices().then((prices) => {
      expect(prices.length).to.be.greaterThan(1);
      const sorted = [...prices].sort((a, b) => a - b);
      expect(prices).to.deep.equal(sorted);
    });
  });
});
