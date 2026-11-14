import SearchPage from "../../pages/SearchPage";

describe("Tìm kiếm sản phẩm", () => {
  let data;

  before(() => {
    cy.fixture("search").then((d) => (data = d));
  });

  beforeEach(() => {
    SearchPage.visitHome();
  });

  it("AT-05: Tìm kiếm sản phẩm hợp lệ", () => {
    SearchPage.search(data.valid);
    cy.url().should("include", "product/search");
    SearchPage.resultItems().should("have.length.greaterThan", 0);
    SearchPage.resultItems().first().should("contain.text", data.valid);
  });

  it("AT-06: Tìm kiếm từ khóa không tồn tại", () => {
    SearchPage.search(data.invalid);
    cy.contains("There is no product that matches the search criteria").should(
      "be.visible",
    );
    SearchPage.resultItems().should("not.exist");
  });
});
