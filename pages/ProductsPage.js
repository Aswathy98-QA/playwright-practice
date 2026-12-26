class ProductsPage {
  constructor(page) {
    this.page = page;
    this.title = page.getByText("Products");
    this.sortDropdown = page.locator(
      '[data-test="product-sort-container"]'
    );
    this.prices = page.locator(".inventory_item_price");
  }

  async sortByPriceLowToHigh() {
    await this.sortDropdown.selectOption("lohi");
  }

  async getPrices() {
    const priceTexts = await this.prices.allTextContents();
    return priceTexts.map((price) => Number(price.replace("$", "")));
  }
}

module.exports = { ProductsPage };