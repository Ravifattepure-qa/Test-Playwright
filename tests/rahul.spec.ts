import{test,expect} from '@playwright/test';



test('login to rahulsheety',async({page})=>{


   const username= page.getByLabel('UserName');
   const password=page.getByRole('textbox',{name:'Password'});
   const signin=page.getByRole("button",{name:'Sign In'});

   await page.goto("https://rahulshettyacademy.com/loginpagePractise/");

   console.log( await page.title())
   await expect(page).toHaveTitle("LoginPage Practise | Rahul Shetty Academy");
  //username
   await username.fill("rahulshett")
   await password.fill("Learning@830$3mK2")
 //  await page.locator(".checkmark").nth(2).check();
   await page.locator("#terms").click();
   await signin.click()
   
   //to check negative test

 //  await username.fill("");
  // await password.fill("Learning@830$3mK2")
  // await page.locator("#terms").click();
  // await signin.click()





})