// import {test, expect} from '@playwright/test';

// test ('Launch' , async function({page}) {

//     const browser = await chromium.launch();

//     const context1 = await browser.newContext();
//     const context2 = await browser.newContext();

//     const page1 = await context1.newPage();
//     const page2 = await context2.newPage();

// });

import { test, expect, chromium } from '@playwright/test';

test('Launch', async function () {

    const browser = await chromium.launch();

    const context1 = await browser.newContext();
    const context2 = await browser.newContext();

    const page1 = await context1.newPage();
    const page2 = await context2.newPage();

    await page1.goto('https://www.google.com');
    await page2.goto('https://www.google.com');

    console.log('Page 1 title:', await page1.title());
    console.log('Page 2 title:', await page2.title());

    await browser.close();
});