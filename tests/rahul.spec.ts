import{test,expect} from '@playwright/test';



test('login to rahulsheety',async({page})=>{

   const username= page.getByLabel('UserName');
   const password=page.getByRole('textbox',{name:'Password'});
   const signin=page.getByRole("button",{name:'Sign In'});
   const cardtitle=page.locator(".card-body a")
   

   await page.goto("https://rahulshettyacademy.com/loginpagePractise/");

   console.log( await page.title())
   await expect(page).toHaveTitle("LoginPage Practise | Rahul Shetty Academy");
  //username
   await username.fill("rahulshett")
   await password.fill("Learning@830$3mK2")
  // await page.locator("#terms").click();
   await signin.click();
   //print the error message 

   console.log(await  page.locator("[Style*='block']").textContent());      //Imp Step
  
   await expect(page.locator("[Style*='block']")).toContainText("Incorrect")
  
   //to validate the postive scenario 

  await username.fill("");
  await username.fill("rahulshettyacademy")
  await password.fill("Learning@830$3mK2")
 await page.locator("#terms").click();
  await signin.click()

  
 console.log("Dashboard page loaded");
await cardtitle.first().waitFor()  //it wait till the 1st eleemnt is loaded 

 await expect(page.getByText("Shop Name")).toBeVisible();

 // to print the Iphoneout of 4 product 
//await page.locator(".card-body a").nth(0)
//or we can use the getbytext as well
const printiphone=await cardtitle.first().textContent();
console.log(printiphone) //print Iphone
const print2nd=await cardtitle.nth(1).textContent();
console.log(print2nd) //print Iphone
// Print all the card titile 
const allcardtitle=await cardtitle.allTextContents();
console.log(allcardtitle)

})

test('UI Controls',async({page})=>{



await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
 await page.getByLabel('UserName').fill("rahulshettyacademy")
  await page.getByRole('textbox',{name:'Password'}).fill("Learning@830$3mK2")
  //Handle the radio
  await page.getByRole("radio",{name: "User"}).click()
  await page.locator("#okayBtn").click();
  //validate
  await page.getByText("User",{exact:true}).isChecked();
  await expect(page.getByText("User",{exact:true})).toBeChecked()

  //Handle the checkbox

  await page.locator("#terms").click();
  await page.locator("#terms").isChecked;

  // handle the drop down 
  await page.locator("select.form-control").selectOption("Teacher")
  await expect(page.locator("select.form-control")).toBeVisible();

  // to validate the text is blinking or not 

 


  

})
test('child window',async({browser})=>{


  const context=  await browser.newContext()
  const page=await context.newPage()

  const pagelink= page.locator("[href='https://rahulshettyacademy.com/documents-request']");

  await page.goto("https://rahulshettyacademy.com/loginpagePractise/");

  await page.locator("[href='https://rahulshettyacademy.com/documents-request']")
  await expect(pagelink).toHaveAttribute('class','blinkingText')

  //promise al is used to complete the steps 
  const [newpage1]= await Promise.all([
   
    context.waitForEvent('page'),
    pagelink.click()
  ])

  const title=newpage1.getByTitle('RS Academy')
  console.log(title)
  const text=await newpage1.locator(".red").textContent()
  console.log(text)




})

 
