import { test, expect } from '@playwright/test';

test.describe('Login functionalities', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('https://practicesoftwaretesting.com/auth/login'); 
    await page.locator('#email').fill('customer@practicesoftwaretesting.com');
  });

  test('Wrong password log in', async ({ page }) => {        
    await page.locator('#password').fill('wrongpassword');

    await page.locator('.btnSubmit').click();
        
    await expect(page.locator('.alert-danger')).toBeVisible();
    await expect(page.locator('.alert-danger')).toContainText('Invalid email or password');
  });

  test('Log in with valid credentials', async ({ page }) => {
    await page.locator('#password').fill('welcome01');

    await page.locator('.btnSubmit').click();
        
    await expect(page).toHaveTitle('Overview - Practice Software Testing - Toolshop - v5.0');
  });

});

test.describe('Account functionalities', () => {
    
  test.beforeEach(async ({ page }) => {
    await page.goto('https://practicesoftwaretesting.com/auth/login');
    await page.locator('#email').fill('customer@practicesoftwaretesting.com');
    await page.locator('#password').fill('welcome01');
    await page.locator('.btnSubmit').click();
  });

  test('Favorited product in the profile', async ({ page }) => {
    await page.locator('.nav-link.active').click();

    const firstProduct = page.locator('.card').first();
    const productName = await firstProduct.locator('.card-title').innerText();
    
    await firstProduct.waitFor({ state: 'visible' });
    await firstProduct.click();


    await page.locator('#btn-add-to-favorites').click();

    await page.goto('https://practicesoftwaretesting.comaccount/favorites');

    await expect(page.locator('.card')).toContainText(productName);
  });

  test('Searching for bolt', async ({ page }) => {
    const searchInput = page.locator('#search-query');
    await searchInput.fill('bolt');
    await page.getByRole('button', { name: 'Search' }).click();

    const productCards = page.locator('.card');
    
    await expect(productCards.first()).toBeVisible();

    const allCards = await productCards.all();
    for (const card of allCards) {
        const name = await card.getByTestId('product-name').innerText();
        expect(name.toLowerCase()).toContain('bolt');
    }
  });
});