const {test,expect}=require('@playwright/test');
test('title',async({page})=>{
await page.goto('https://www.makemytrip.com/');
await expect(page).toHaveTitle(/MakeMyTrip/);
await page.getByPlaceholder('Enter Mobile Number').fill('9542725521');
await page.locator('xpath=//button[@class="capText font16"]').click();
await page.waitForTimeout(3000);
})
