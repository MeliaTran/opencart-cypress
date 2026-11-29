// Page Object for the product category page (OpenCart 4.1.0.4).
// Used by AT-07 (sort products by price).
import { toNumber } from "./utils";

class CategoryPage {
  // Open category 20 and show up to 100 products so all prices can be checked at once
  visit() {
    cy.visit("/index.php?route=product/category&language=en-gb&path=20&limit=100");
  }

  // Choose a sort option in the "Sort By" dropdown by its visible label
  sortBy(label) {
    cy.get("#input-sort").select(label);
  }

  // Read the price of every product on the page and return them as an array of numbers.
  // If a product has a special price (.price-new) use it, otherwise use the regular price (.price).
  getPrices() {
    return cy.get(".product-thumb").then(($items) =>
      [...$items].map((el) => {
        const priceNew = el.querySelector(".price-new");
        const priceEl = priceNew || el.querySelector(".price");
        return toNumber(priceEl.textContent);
      })
    );
  }
}

export default new CategoryPage();