// import {test, expect} from '@playwright/test'

// test ('Login test', async function ({page}) {
 
// await page.goto('https://www.saucedemo.com/');

// await page.getByPlaceholder('Username').fill('standard_user');
// await page.getByPlaceholder('Password').fill('secret_sauce');

// await page.locator("[name ='login-button' ]").click();

// await page.getByText('Open Menu').click();

// await page.getByText('Logout').click(); 

// await expect(page).toHaveURL('https://www.saucedemo.com/');

// await expect(page.getByPlaceholder('Username')).toBeVisible();

// await expect(page.getByPlaceholder('Password')).toBeVisible();

// })

import {test, expect, chromium} from '@playwright/test';
import { LoginPage } from './pages/LoginPage';
import {Test} from './pages/Test';

test ('Verify Test' , async function({page}) {

    const loginpage = new LoginPage(page);

    await page.goto('https://www.saucedemo.com/');

    await loginpage.login('standard_user','secret_sauce');

    const testTest = new Test(page);

    await testTest.test('', '', '');

    

});