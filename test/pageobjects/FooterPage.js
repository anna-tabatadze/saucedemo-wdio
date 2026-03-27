class FooterPage {
    get footer() {
        return $('footer.footer');
    }

    get twitterLink() {
        return $('.social_twitter a');
    }

    get facebookLink() {
        return $('.social_facebook a');
    }

    get linkedinLink() {
        return $('.social_linkedin a');
    }

    async scrollToFooter() {
        await this.footer.scrollIntoView();
    }

    async clickSocialLinkAndGetUrl(linkEl) {
        await this.footer.scrollIntoView();
        const originalHandle = await browser.getWindowHandle();
        const windowsBefore = await browser.getWindowHandles();

        await linkEl.click();

        await browser.waitUntil(async () => {
            const current = await browser.getWindowHandles();
            return current.length > windowsBefore.length;
        }, { timeout: 5000 });

        const allWindows = await browser.getWindowHandles();
        const newWindow = allWindows.find(w => !windowsBefore.includes(w));
        await browser.switchToWindow(newWindow);
        await browser.waitUntil(
            async () => (await browser.getUrl()) !== 'about:blank',
            { timeout: 10000, timeoutMsg: 'New tab did not finish loading' }
        );
        const url = await browser.getUrl();
        await browser.switchToWindow(originalHandle);

        return url;
    }
}

module.exports = new FooterPage();
