# Mobile Test Automation POC

## 📋 Table of Contents
- [Overview](#overview)
- [POC Objective](#poc-objective)
- [Technology Stack](#technology-stack)
- [Architecture](#architecture)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Getting Started](#getting-started)
- [Configuration](#configuration)
- [Test Execution](#test-execution)
- [Test Suite Details](#test-suite-details)
- [Key Features](#key-features)
- [POC Findings](#poc-findings)
- [Troubleshooting](#troubleshooting)

---

## Overview

This project is a **Proof of Concept (POC)** for cross-platform mobile test automation using a unified JavaScript-based framework. It demonstrates automated testing capabilities for both Android and iOS native applications using real devices with parallel execution support.

**Framework**: WebdriverIO + Appium + BrowserStack  
**Platforms**: Android & iOS  
**Execution**: Cloud-based (BrowserStack) with parallel execution capabilities

---

## POC Objective

Validate the feasibility of implementing a unified JavaScript-based automation framework for native Android and iOS applications that:
- Supports testing on **real devices** (not emulators)
- Enables **parallel execution** across multiple platforms
- Integrates with cloud infrastructure for scalability
- Aligns with internal team expertise in JavaScript

---

## Technology Stack

| Component | Technology | Purpose |
|-----------|------------|---------|
| **Test Framework** | WebdriverIO | Test automation framework with Mocha BDD interface |
| **Mobile Automation** | Appium | Protocol for native mobile automation |
| **Cloud Platform** | BrowserStack App Automate | Real device cloud infrastructure |
| **Android Driver** | UiAutomator2 | Android automation engine |
| **iOS Driver** | XCUITest | iOS automation engine |
| **Runtime** | Node.js | JavaScript execution environment |
| **Reporting** | Spec Reporter + BrowserStack Dashboard | Test result visualization |

---

## Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    Test Scripts (JavaScript)                 │
│                      basic.e2e.js                           │
└───────────────────────────┬─────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                     WebdriverIO Runner                       │
│                     wdio.conf.js                            │
└───────────────────────────┬─────────────────────────────────┘
                            │
                            ▼ (Appium Protocol)
┌─────────────────────────────────────────────────────────────┐
│                   BrowserStack Hub                           │
│          hub-cloud.browserstack.com:4444                    │
└───────────┬─────────────────────────────┬───────────────────┘
            │                             │
            ▼                             ▼
┌───────────────────────┐     ┌───────────────────────┐
│   Android Device      │     │    iOS Device         │
│   Google Pixel 7      │     │    iPhone 14          │
│   Android 13.0        │     │    iOS 16             │
│   UiAutomator2        │     │    XCUITest           │
└───────────────────────┘     └───────────────────────┘
```

---

## Project Structure

```
Mobile_POC/
├── basic.e2e.js                 # Cross-platform test suite
├── wdio.conf.js                 # WebdriverIO configuration
├── package.json                 # Project dependencies
├── readme.md                    # This documentation
├── apps/                        # Application binaries (.apk, .ipa)
├── log/                         # Performance metrics
│   └── key-metrics.json
├── logs/                        # Test execution logs
│   └── performance-report/
└── node_modules/                # Dependencies
```

---

## Prerequisites

### Required Software
- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js)
- **BrowserStack Account** - [Sign up](https://browserstack.com)

### BrowserStack Setup
1. Create an account at [browserstack.com](https://browserstack.com)
2. Select **App Automate** trial
3. Navigate to **Account Settings** and retrieve:
   - Username
   - Access Key
4. Go to **App Automate → App Management** to upload your mobile apps
5. Note the generated `bs://` URL for each uploaded app

---

## Getting Started

### 1. Clone or Initialize Project

```bash
cd Mobile_POC
npm init -y
```

### 2. Install Dependencies

```bash
npm install --save-dev webdriverio @wdio/cli @wdio/local-runner @wdio/mocha-framework @wdio/spec-reporter appium
```

Or simply:

```bash
npm install
```

### 3. Configure Environment Variables

**Windows (PowerShell):**
```powershell
setx BROWSERSTACK_USERNAME "your_username"
setx BROWSERSTACK_ACCESS_KEY "your_access_key"
```

**macOS/Linux (bash/zsh):**
```bash
export BROWSERSTACK_USERNAME="your_username"
export BROWSERSTACK_ACCESS_KEY="your_access_key"
```

**For persistent environment variables**, add to:
- Windows: System Environment Variables
- macOS/Linux: `~/.bashrc`, `~/.zshrc`, or `~/.bash_profile`

### 4. Upload Apps to BrowserStack

1. Access BrowserStack dashboard
2. Navigate to **App Automate → App Management**
3. Upload your `.apk` (Android) and/or `.ipa` (iOS) files
4. Copy the generated `bs://xxxxxxxx` app ID
5. Update `wdio.conf.js` with the app ID in the capabilities section

---

## Configuration

The `wdio.conf.js` file contains all test execution settings:

### Key Configuration Parameters

```javascript
exports.config = {
  user: process.env.BROWSERSTACK_USERNAME,
  key: process.env.BROWSERSTACK_ACCESS_KEY,
  hostname: 'hub-cloud.browserstack.com',
  
  maxInstances: 2,              // Parallel execution limit
  
  capabilities: [
    {
      // Android Configuration
      platformName: 'Android',
      'appium:deviceName': 'Google Pixel 7',
      'appium:platformVersion': '13.0',
      'appium:automationName': 'UiAutomator2',
      'appium:app': 'bs://your-android-app-id'
    },
    {
      // iOS Configuration
      platformName: 'iOS',
      'appium:deviceName': 'iPhone 14',
      'appium:platformVersion': '16',
      'appium:automationName': 'XCUITest',
      'appium:app': 'bs://your-ios-app-id'
    }
  ],
  
  framework: 'mocha',
  mochaOpts: {
    ui: 'bdd',
    timeout: 240000              // 4 minutes per test
  }
};
```

### Device Capabilities

| Platform | Device | OS Version | Automation Engine | App |
|----------|--------|------------|-------------------|-----|
| Android | Google Pixel 7 | 13.0 | UiAutomator2 | ApiDemos |
| iOS | iPhone 14 | 16 | XCUITest | Sample App |

---

## Test Execution

### Run All Tests

```bash
npx wdio run wdio.conf.js
```

### Expected Output

```
Execution of 2 workers started at...

[Android Google Pixel 7 #0-0] Running: Android Google Pixel 7
[iPhone 14 #0-1] Running: iPhone 14

[Android Google Pixel 7 #0-0] PASSED in Android 13.0
[iPhone 14 #0-1] PASSED in iOS 16

Spec Files: 2 passed, 2 total (100% completed) in 00:01:30
```

### View Results in BrowserStack

1. Log in to [BrowserStack Dashboard](https://app-automate.browserstack.com/)
2. Navigate to **App Automate → Builds**
3. Find your timestamped build (e.g., `Mobile POC - 2026-02-22 14:30:15`)
4. View detailed test execution, logs, screenshots, and device metrics

---

## Test Suite Details

### Test File: `basic.e2e.js`

**Suite**: Cross Platform Mobile POC

#### Android Test Flow

1. **Navigate to Views**
   - Locate and tap "Views" menu using UiSelector
   
2. **Scroll and Select Buttons**
   - Scroll down to find "Buttons" option
   - Tap on "Buttons" to navigate
   
3. **Verify Button Elements**
   - Assert at least one button widget exists
   
4. **Interact with Button**
   - Click the first button to validate interaction

**Key Selectors** (UiAutomator2):
```javascript
$('android=new UiSelector().text("Views")')
$('android=new UiSelector().text("Buttons")')
$$('android.widget.Button')
```

#### iOS Test Flow

1. **Navigate to Text Screen**
   - Tap "Text Button" from main menu
   - Validate text field loads successfully
   
2. **Return to Main Menu**
   - Tap back button to return
   
3. **Open Alert Screen**
   - Tap "Alert" option
   - Verify alert popup displays
   
4. **Close Alert**
   - Tap "OK" button to dismiss

**Key Selectors** (XCUITest):
```javascript
$('//XCUIElementTypeButton[@name="Text Button"]')
$('//XCUIElementTypeButton[@name="Alert"]')
$('//XCUIElementTypeButton[@name="OK"]')
```

---

## Key Features

✅ **Cross-Platform Support** - Single framework for Android & iOS  
✅ **Parallel Execution** - Run tests simultaneously on multiple devices  
✅ **Real Device Testing** - Execute on actual devices via BrowserStack  
✅ **Cloud-Based** - No local device or emulator setup required  
✅ **Automatic Reporting** - Session status auto-updated to BrowserStack  
✅ **Platform-Specific Selectors** - UiSelector for Android, XPath for iOS  
✅ **Timestamped Builds** - Easy tracking and historical analysis  
✅ **Debug Mode** - Enhanced logging for troubleshooting  
✅ **Scalable Architecture** - Ready for enterprise adoption

---

## POC Findings

### Tool Evaluation

#### ❌ Playwright
- **Status**: Evaluated but rejected
- **Reason**: Lacks native mobile application automation support
- **Suitable For**: Web-based mobile testing only

#### ✅ Appium + WebdriverIO
- **Status**: Selected
- **Reasons**:
  - Industry standard for native mobile automation
  - Strong JavaScript/TypeScript support
  - Aligns with internal team expertise
  - Excellent community support and documentation

### Infrastructure Challenges

#### Challenge 1: VDI Environment Limitation
**Problem**: Local Android Emulator setup failed in corporate VDI environment
- Hardware virtualization (VT-x/SVM) not supported
- Nested virtualization restrictions
- BIOS-level changes not feasible in managed environment

**Solution**: Adopted cloud-based execution strategy

#### Challenge 2: Cloud Platform Selection
**Decision**: BrowserStack App Automate
- Eliminates local hardware dependencies
- Provides access to real devices
- Enables parallel execution
- Centralized reporting and analytics
- Simple integration with WebdriverIO

### Implementation Phases

| Phase | Focus | Outcome |
|-------|-------|---------|
| **Phase 1** | Android Validation | ✅ ApiDemos APK uploaded, UiAutomator2 configured, navigation/interactions validated |
| **Phase 2** | iOS Validation | ✅ Sample app tested, XCUITest configured, screen transitions/alerts validated |
| **Phase 3** | Parallel Execution | ✅ maxInstances: 2 configured, simultaneous Android/iOS execution successful |

### Architecture Decision

**Selected Approach**: Raw WebdriverIO remote execution via BrowserStack hub

**Key Configuration Decisions**:
- Build and project names standardized with timestamps
- `afterTest` hook implemented for session status updates
- Debug mode enabled for comprehensive logging
- Spec reporter for local console output

### Outcome Summary

**✅ POC Status**: **SUCCESSFUL**

The POC successfully validated:
- Cross-platform native automation using unified JavaScript framework
- Scalable, cloud-based infrastructure
- Parallel execution capabilities
- Suitability for enterprise adoption

**Recommended Next Steps**:
1. Integrate with CI/CD pipeline
2. Expand test coverage
3. Implement Page Object Model (POM)
4. Add data-driven testing capabilities
5. Configure comprehensive reporting (Allure, Mochawesome)

---

## Troubleshooting

### Common Issues

#### ❌ Authentication Failure
```
ERROR: Invalid username or access key
```
**Solution**: Verify environment variables are set correctly
```bash
echo %BROWSERSTACK_USERNAME%    # Windows
echo $BROWSERSTACK_USERNAME     # macOS/Linux
```

#### ❌ App Not Found
```
ERROR: App with given app URL is not found
```
**Solution**: Verify app is uploaded and `bs://` URL is correct in `wdio.conf.js`

#### ❌ Element Not Found
```
ERROR: An element could not be located
```
**Solution**: 
- Verify element selector using BrowserStack Inspector
- Add explicit waits: `await element.waitForDisplayed({ timeout: 10000 })`

#### ❌ Timeout Errors
```
ERROR: Timeout of 240000ms exceeded
```
**Solution**: Increase timeout in `wdio.conf.js` or optimize test selectors

#### ❌ Parallel Execution Queued
```
WARN: Tests queued due to parallel limit
```
**Solution**: Free tier has limited parallelization. Upgrade BrowserStack plan or reduce `maxInstances`

### Debug Tips

1. **Enable Debug Logging**: Already enabled in `wdio.conf.js`
   ```javascript
   logLevel: 'debug'
   ```

2. **View BrowserStack Logs**: Check session details in BrowserStack dashboard for device logs, Appium logs, and network logs

3. **Use BrowserStack Inspector**: Use live testing mode to inspect elements and test selectors

4. **Add Screenshots**: Capture screenshots on failure
   ```javascript
   await driver.saveScreenshot('./screenshot.png');
   ```

---

## Additional Resources

- [WebdriverIO Documentation](https://webdriver.io/docs/gettingstarted)
- [Appium Documentation](http://appium.io/docs/en/latest/)
- [BrowserStack App Automate Guide](https://www.browserstack.com/app-automate)
- [UiAutomator2 Selector Guide](https://developer.android.com/reference/androidx/test/uiautomator/UiSelector)
- [XCUITest Element Reference](https://developer.apple.com/documentation/xctest/xcuielement)

---

**Last Updated**: February 22, 2026  
**Project Status**: POC Complete ✅  
**Maintainer**: Vinothkumar Bojarajan