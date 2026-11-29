import CategoryPage from "../../pages/CategoryPage";

describe("Sắp xếp sản phẩm", () => {
  beforeEach(() => {
    CategoryPage.visit();
  });

  it("AT-07: Sắp xếp sản phẩm theo giá tăng dần", () => {
    CategoryPage.sortBy("Price (Low > High)");
    cy.url().should("include", "sort=p.price").and("include", "order=ASC");
    CategoryPage.getPrices().then((prices) => {
      expect(prices.length).to.be.greaterThan(1);
      const sorted = [...prices].sort((a, b) => a - b);
      expect(prices).to.deep.equal(sorted);
    });
  });
});