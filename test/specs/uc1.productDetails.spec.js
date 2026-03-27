const { expect } = require('chai');
const LoginPage = require('../pageObjects/LoginPage');
const InventoryPage = require('../pageObjects/InventoryPage');
const ProductDetailsPage = require('../pageObjects/ProductDetailsPage');
const logger = require('../utils/logger');

const PRODUCT_NAME = 'Sauce Labs Fleece Jacket';

describe('UC-1: Product Details Verification', () => {
    let inventoryPrice;
    let inventoryDescription;

    describe('Given the user is logged in and on the Inventory page', () => {
        before(async () => {
            logger.info('UC-1 starting — logging in as standard_user');
            await LoginPage.open();
            await LoginPage.login('standard_user', 'secret_sauce');
        });

        describe(`When the user clicks on the "${PRODUCT_NAME}" title`, () => {
            before(async () => {
                logger.product(PRODUCT_NAME, 'Reading details from Inventory page');
                inventoryPrice = await InventoryPage.getProductPrice(PRODUCT_NAME);
                inventoryDescription = await InventoryPage.getProductDescription(PRODUCT_NAME);
                logger.product(PRODUCT_NAME, `Inventory price: ${inventoryPrice}`);

                await InventoryPage.clickProduct(PRODUCT_NAME);
                await browser.waitUntil(
                    async () => (await ProductDetailsPage.getName()) === PRODUCT_NAME,
                    { timeout: 5000, timeoutMsg: 'Product Details page did not load in time' }
                );
            });

            it('Then the Product Details page should display the correct product name', async () => {
                const nameOnPage = await ProductDetailsPage.getName();
                expect(nameOnPage).to.equal(PRODUCT_NAME);
            });

            it('Then the price should match the one on the Inventory page', async () => {
                const detailsPrice = await ProductDetailsPage.getPrice();
                logger.product(PRODUCT_NAME, `Details price: ${detailsPrice} | Inventory price: ${inventoryPrice}`);
                expect(detailsPrice).to.equal(inventoryPrice);
            });

            it('Then the description should match the one on the Inventory page', async () => {
                const detailsDescription = await ProductDetailsPage.getDescription();
                logger.product(PRODUCT_NAME, 'Comparing descriptions');
                expect(detailsDescription).to.equal(inventoryDescription);
            });

            describe('When the user adds the item to the cart', () => {
                before(async () => {
                    logger.product(PRODUCT_NAME, 'Adding item to cart');
                    await ProductDetailsPage.addToCart();
                });

                it('Then the cart badge should become visible', async () => {
                    const isVisible = await ProductDetailsPage.cartBadge.isDisplayed();
                    expect(isVisible).to.be.true;
                    logger.product(PRODUCT_NAME, 'Item added to cart successfully');
                });
            });
        });
    });
});
