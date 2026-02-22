/**
 * WebdriverIO configuration for mobile automation testing on BrowserStack
 * 
 * @config
 * @description Configures WebdriverIO to run automated tests on Android and iOS devices
 * using Appium with BrowserStack as the remote testing platform.
 * 
 * @property {string} runner - Test runner type set to 'local'
 * @property {string} user - BrowserStack username from environment variable
 * @property {string} key - BrowserStack access key from environment variable
 * @property {string} hostname - BrowserStack hub hostname
 * @property {number} port - HTTPS port for BrowserStack connection
 * @property {string} protocol - Protocol used (HTTPS)
 * @property {string} path - WebDriver endpoint path
 * @property {string[]} specs - Array of test spec file paths
 * @property {string} framework - Test framework (Mocha)
 * @property {string[]} reporters - Test reporters to use
 * @property {number} maxInstances - Maximum parallel test instances
 * @property {Object} mochaOpts - Mocha framework options
 * @property {string} mochaOpts.ui - Mocha UI style (BDD)
 * @property {number} mochaOpts.timeout - Test timeout in milliseconds (240000ms)
 * @property {Object[]} capabilities - Array of device capabilities for Android and iOS
 * @property {Function} afterTest - Hook executed after each test to report status to BrowserStack
 * 
 * @example
 * // Run tests in parallel on Google Pixel 7 (Android 13) and iPhone 14 (iOS 16)
 */
const buildNameValue = 'Mobile Automation POC_ ' + new Date().toISOString();
const projectNameValue = 'Appium_WebdriverIO_and_JS_POC';

exports.config = {

    runner: 'local',

    // BrowserStack Credentials
    user: process.env.BROWSERSTACK_USERNAME,
    key: process.env.BROWSERSTACK_ACCESS_KEY,

    hostname: 'hub.browserstack.com',
    port: 443,
    protocol: 'https',
    path: '/wd/hub',

    specs: ['./basic.e2e.js'],

    framework: 'mocha',

    reporters: ['spec'],

    maxInstances: 2,  // Parallel capable (free plan may queue)

    mochaOpts: {
        ui: 'bdd',
        timeout: 240000
    },

    capabilities: [

        // =====================
        // ANDROID CAPABILITY
        // =====================
        {
            platformName: 'Android',
            'appium:automationName': 'UiAutomator2',
            'appium:app': 'bs://1f8b27c7df63eb8dd70a5bf1c98cf9c4138f5ec5',

            'bstack:options': {
            deviceName: 'Google Pixel 7',
            platformVersion: '13.0',
            projectName: projectNameValue,
            buildName: buildNameValue,
            sessionName: 'Android Test',
            debug: true
            }
        },

        // =====================
        // IOS CAPABILITY
        // =====================
        {
            platformName: 'iOS',
            'appium:automationName': 'XCUITest',
            'appium:app': 'bs://sample.app',

            'bstack:options': {
                deviceName: 'iPhone 14',
                platformVersion: '16',
                projectName: projectNameValue,
                buildName: buildNameValue,
                sessionName: 'iOS Test',
                debug: true
            }
        }

    ],

    afterTest: async function (test, context, { error }) {
        if (error) {
            await browser.execute(
                'browserstack_executor: {"action": "setSessionStatus", "arguments": {"status":"failed","reason":"' + error.message + '"}}'
            );
        } else {
            await browser.execute(
                'browserstack_executor: {"action": "setSessionStatus", "arguments": {"status":"passed","reason":"Test passed"}}'
            );
        }
    }

};

