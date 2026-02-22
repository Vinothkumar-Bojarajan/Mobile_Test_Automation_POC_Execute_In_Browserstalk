/**
 * Cross Platform Mobile POC test suite
 * Performs extended validation on both Android and iOS platforms
 * 
 * @description
 * Tests cross-platform mobile application functionality:
 * - Android: Tests Views navigation and Button widget interactions using ApiDemos app
 * - iOS: Tests Text and Alert button interactions using a sample app
 * 
 * @async
 * @function should perform extended validation
 * 
 * @returns {Promise<void>}
 * 
 * @example
 * // Android flow:
 * // 1. Opens Views menu
 * // 2. Scrolls to and clicks Buttons option
 * // 3. Validates at least one Button widget exists
 * // 4. Validates button interaction by clicking
 * 
 * @example
 * // iOS flow:
 * // 1. Navigates to Text screen and validates content loads
 * // 2. Returns to main menu
 * // 3. Opens Alert screen and validates alert popup
 * // 4. Closes alert using OK button
 * 
 * @throws {Error} If elements fail to display within timeout or interactions fail
 * 
 * @note Requires WebdriverIO and appium drivers configured for cross-platform testing
 * @note Uses platform-specific selectors (UiSelector for Android, XPath for iOS)
 */
describe('Cross Platform Mobile POC', () => {

    it('should perform extended validation', async () => {

        const platform = driver.capabilities.platformName;

        // =========================
        // ANDROID FLOW (ApiDemos)
        // =========================
        if (platform === 'Android') {

            // Open Views
            const views = await $('~Views');
            await views.waitForDisplayed({ timeout: 20000 });
            await views.click();

            // Scroll to Buttons
            await $('android=new UiScrollable(new UiSelector().scrollable(true))\
        .scrollIntoView(new UiSelector().textContains("Buttons"))');

            // Click Buttons option
            const buttonsOption = await $('android=new UiSelector().textContains("Buttons")');
            await buttonsOption.click();

            // Validate that at least one android.widget.Button exists
            const buttonsOnScreen = await $$('android=new UiSelector().className("android.widget.Button")');

            await expect(buttonsOnScreen.length).toBeGreaterThan(0);

            // Click first button to validate interaction
            await buttonsOnScreen[0].click();

            await driver.pause(1000);
        }

        // =========================
        // IOS FLOW (Sample App)
        // =========================
        if (platform === 'iOS') {

            // Validate Text button
            const textButton = await $('~Text');
            await textButton.waitForDisplayed({ timeout: 20000 });
            await textButton.click();

            // Validate content page loaded
            const contentElement = await $('//*[@type="XCUIElementTypeStaticText"]');
            await contentElement.waitForDisplayed({ timeout: 20000 });

            // Navigate back
            await driver.back();

            // Validate Alert button
            const alertButton = await $('~Alert');
            await alertButton.waitForDisplayed({ timeout: 20000 });
            await alertButton.click();

            // Validate alert popup
            const alert = await $('//*[@type="XCUIElementTypeAlert"]');
            await alert.waitForDisplayed({ timeout: 20000 });

            // Close alert
            const okButton = await $('~OK');
            if (await okButton.isExisting()) {
                await okButton.click();
            }
        }

    });

});