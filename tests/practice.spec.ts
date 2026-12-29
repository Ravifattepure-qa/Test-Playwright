import{test,expect} from '@playwright/test'

test('Register',async({page})=>{
await page.goto("https://rahulshettyacademy.com/client/#/auth/login")

await page.locator(".btn1").click()
await page.getByPlaceholder("First Name").fill("Ravi")
await page.locator("#lastName").fill("swami")
await page.getByPlaceholder("email@example.com").fill("fattepure42@gmai.com")
await page.locator("#userMobile").fill("9028893827")
await page.locator("select[formcontrolname='occupation']").selectOption("Doctor")
await page.locator("input[type='radio']").first()
await page.locator("#userPassword").fill("Ravi@123")
await page.locator("#confirmPassword").fill("Ravi@123")
await page.locator("[type='checkbox']").click()
await page.getByRole('button',{name:'Register'}).click()
await page.pause()

})