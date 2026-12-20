import { test, expect } from '@playwright/test';

import{baseurl} from '../utils/baseurl.ts';




//use before each Hook 

test.beforeEach(async({page})=>{

  await page .goto(baseurl.theqaindia+"/practice_platform.html")
})

test('login to App',async ({page})=>{


 // await page.goto("https://www.theqaindia.com/practice_platform.html")
console.log(page.url());
  await expect(page).toHaveURL("https://www.theqaindia.com/practice_platform.html")
  console.log("Site open")

  await expect(page.getByText("Interactive Automation ")).toBeVisible();
})

test('lab1 fill form',async({page})=>{

 // await page.goto("https://www.theqaindia.com/practice_platform.html")

  const name=await page.getByPlaceholder("Enter Name")
  name.fill("Ravi")


  await expect(name).toHaveValue("Ravi")
  console.log("name Enter Successfuly")

  const email=await page.getByPlaceholder("Enter Email")
  email.fill("test@123.com")
  await expect(email).toHaveValue("test@123.com")
  console.log("eamil Enter Successfuly")

  const phone=await page.getByPlaceholder("Enter Phone")
  phone.fill("94200797984")
 console.log("phone Enter Successfuly")
  await expect(phone).toHaveValue("94200797984")

  const address=await page.getByPlaceholder("Enter Address...")
  address.fill("Hingoli")
  await expect(address).toHaveValue("Hingoli")
  console.log("Address Enter Successfuly")

   await page.getByText("MALE", {exact: true}).check()
   await expect(page.getByLabel("MALE",{exact:true})).toBeChecked()
  console.log("Radio button selected")

 await page.getByText("SUN",{exact: true}).check()
  console.log("checkbox selected")
 

 // select USA 
  await page.locator('#country').selectOption('USA');

  await expect(await page.locator('#country')).toBeVisible();
  console.log("Dropdown selected")
  
  
  
})



