class InventoryPage {
    get inventoryList() {
        return $('.inventory_list');
    }

    async getProductPrice(productName) {
        const priceEl = await $(
            `//div[contains(@class,'inventory_item')][.//div[contains(@class,'inventory_item_name') and text()='${productName}']]//div[contains(@class,'inventory_item_price')]`
        );
        return priceEl.getText();
    }

    async getProductDescription(productName) {
        const descEl = await $(
            `//div[contains(@class,'inventory_item')][.//div[contains(@class,'inventory_item_name') and text()='${productName}']]//div[contains(concat(' ', normalize-space(@class), ' '), ' inventory_item_desc ')]`
        );
        return descEl.getText();
    }

    async clickProduct(productName) {
        const nameEl = await $(`//div[contains(@class,'inventory_item_name') and text()='${productName}']`);
        await nameEl.click();
    }
}

module.exports = new InventoryPage();
