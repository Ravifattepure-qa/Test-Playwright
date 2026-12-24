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
      // SCROLL in to view if needed
      page.pause()
     await page.getByText("Checkboxes").scrollIntoViewIfNeeded()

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

test('Dropdown',async({page})=>{

await page.getByRole('link',{name:'Dropdown' ,exact:true}).click()

await expect(page).toHaveURL('https://the-internet.herokuapp.com/dropdown')

//title is visible or not

await expect(page.getByRole('heading',{name:'Dropdown List'})).toBeVisible()
console.log('page landed on dropdown')

const drop=await page.locator('#dropdown')
await drop.selectOption({label:'Option 1'})  // add 1 after check

await expect(drop).toHaveValue('1')
//validate alos same 
await expect(drop.locator('option:checked')).toHaveText('Option 1')

console.log('Dropdown selected')
})

test('File Upload',async({page})=>{

  await page.getByRole('link', {name:'File Upload'}).click()

  await page.locator('#file-upload').setInputFiles('c:/Users/Shree/Downloads/Resume.pdf')
  //click on upload file

  await page.getByRole('button',{name:'Upload'}).click()

  //verify test
  await expect(await page.getByText('File Uploaded!')).toBeVisible()

})

test.only('dowmlaod the file',async({page})=>{

  await page.getByText('File Download',{exact:true}).click()

  await page.getByRole('link',{name:'1102__________.png'}).click()
})