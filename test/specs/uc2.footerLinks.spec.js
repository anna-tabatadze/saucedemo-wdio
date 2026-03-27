const { expect } = require('chai');
const LoginPage = require('../pageObjects/LoginPage');
const FooterPage = require('../pageObjects/FooterPage');
const logger = require('../utils/logger');

describe('UC-2: Footer & Social Links', () => {
    describe('Given the user is logged in and the footer is visible', () => {
        before(async () => {
            logger.info('UC-2 starting — logging in as standard_user');
            await LoginPage.open();
            await LoginPage.login('standard_user', 'secret_sauce');
            await FooterPage.scrollToFooter();
        });

        it('Then the Twitter link should be displayed in the footer', async () => {
            const isDisplayed = await FooterPage.twitterLink.isDisplayed();
            expect(isDisplayed).to.be.true;

            const href = await FooterPage.twitterLink.getAttribute('href');
            logger.info(`Twitter href: ${href}`);
            expect(href).to.include('twitter');
        });

        it('Then the Facebook link should be displayed in the footer', async () => {
            const isDisplayed = await FooterPage.facebookLink.isDisplayed();
            expect(isDisplayed).to.be.true;

            const href = await FooterPage.facebookLink.getAttribute('href');
            logger.info(`Facebook href: ${href}`);
            expect(href).to.include('facebook');
        });

        it('Then the LinkedIn link should be displayed in the footer', async () => {
            const isDisplayed = await FooterPage.linkedinLink.isDisplayed();
            expect(isDisplayed).to.be.true;

            const href = await FooterPage.linkedinLink.getAttribute('href');
            logger.info(`LinkedIn href: ${href}`);
            expect(href).to.include('linkedin');
        });

        describe('When the user clicks on a social link', () => {
            it('Then the Twitter page should open in a new tab', async () => {
                const url = await FooterPage.clickSocialLinkAndGetUrl(FooterPage.twitterLink);
                logger.info(`Twitter tab URL: ${url}`);
                // Twitter rebranded to X — the link redirects to x.com
                expect(url).to.match(/twitter|x\.com/);
            });

            it('Then the Facebook page should open in a new tab', async () => {
                const url = await FooterPage.clickSocialLinkAndGetUrl(FooterPage.facebookLink);
                logger.info(`Facebook tab URL: ${url}`);
                expect(url).to.include('facebook');
            });

            it('Then the LinkedIn page should open in a new tab', async () => {
                const url = await FooterPage.clickSocialLinkAndGetUrl(FooterPage.linkedinLink);
                logger.info(`LinkedIn tab URL: ${url}`);
                expect(url).to.include('linkedin');
            });
        });
    });
});
