class ProductDetailsPage {
    get productName() {
        return $('//div[contains(@class, "inventory_details_name")]');
    }

    get productPrice() {
        return $('.inventory_details_price');
    }

    get productDescription() {
        return $('.inventory_details_desc');
    }

    get addToCartButton() {
        return $('button.btn_primary.btn_inventory');
    }

    get backButton() {
        return $('#back-to-products');
    }

    get cartBadge() {
        return $('.shopping_cart_badge');
    }

    async getName() {
        return this.productName.getText();
    }

    async getPrice() {
        return this.productPrice.getText();
    }

    async getDescription() {
        return this.productDescription.getText();
    }

    async addToCart() {
        await this.addToCartButton.click();
    }

    async goBack() {
        await this.backButton.click();
    }
}

module.exports = new ProductDetailsPage();
