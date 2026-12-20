import{test,expect} from '@playwright/test'
import{baseurl} from '../utils/baseurl'



test.beforeEach(async ({page})=>{
 await page.goto(baseurl.heroqoapp)

})

test("login to app",async({page})=>{
   console.log(await page.url())

    await expect.soft(page).toHaveTitle("The Internet")
   console.log("Title verifed")
   await  expect(page).toHaveURL("https://the-internet.herokuapp.com/")
})

test("checkboxes",async({page})=>{

    await page.getByText("Checkboxes", {exact : true}).click()

    await expect(page).toHaveTitle("The Internet")
    

    const check1=await page.locator('//input[@type="checkbox"]').nth(0)

    //const check1 = page.getByRole('checkbox').first();   option we can use the get by role 
      const check2=await page.locator('//input[@type="checkbox"]').nth(1)

    await check1.check()
   await check2.uncheck()

    await expect(check1).toBeChecked()
    await expect(check2).not.toBeChecked()

    console.log("checkbox selected and unslelected ")
})

test('Context Menu',async({page})=>{

   const link = page.getByRole('link',{name:'Context Menu'})
   await link.click()
   console.log("page open")
   await expect(page).toHaveTitle('The Internet')
   await expect(page.getByRole('heading',{name:'Context Menu'})).toBeVisible()

  //right click 

  page.once('dialog',async(dialog)=>{
      let message=dialog.message()
      console.log(message)
      await dialog.accept()
  })
  await page.locator('#hot-spot').click({button : 'right'})

  await page.goBack()
  
})

test('Custom Dropdown',async({page})=>{

  await page.getByRole('link',{name :'Custom Dropdown'}).click()

  await expect(page).toHaveTitle('The Internet')
  
 let validation = await page.getByText('Custom Dropdown')
 expect(validation).toBeVisible()

 //dropdown 

 const dropdwon=await page.getByRole('combobox',{name:'fruit'})
 await dropdwon.click()

 await page.getByRole('option', { name: 'Apple' }).click();
  // Verify selection
    await expect(page.getByText('Selected: Apple')).toBeVisible();
})

test('Drag and Drop(Need both)',async({page})=>{

  await page.getByText('Drag and Drop').click()
  await expect(page).toHaveTitle('The Internet')

  const source= page.locator('#column-a')
  const target=page.locator('#column-b')

  await expect(source).toContainText('A')
  await expect(target).toContainText('B')

  // drag opertion performed
  await source.dragTo(target,{steps: 20})

  await expect(source).toContainText('B')
 await expect(target).toContainText('A')

 console.log("drag and drop validated ")
})