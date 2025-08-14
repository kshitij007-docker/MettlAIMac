
import { test,expect } from '@playwright/test'
import { ai } from '@zerostep/playwright'
import { after } from 'node:test';

test('Mettl QuestionCreation', async ({ page }) => {
  page.setDefaultTimeout(60000);
  await page.goto('https://mettl.pro/corporate/question/create/AIGenerated?dt=mcq')

  // An object with page and test must be passed into every call
  const aiArgs = { page, test }
  await ai('Enter "kshitij.kulshrestha@mettl.com" as Email Address', aiArgs)
  await ai('Enter "Mettl@123" as Password', aiArgs)
  await ai('Click Login to Mettl', aiArgs)
 // await page.waitForTimeout(8_000)
  
 /* await ai('click My Questions',aiArgs)
  await page.waitForTimeout(8_000)*/
  
 // await ai('Add Question',aiArgs)
//  await page.waitForTimeout(20_000)
 // await ai('click "Select Question Type"',aiArgs)
 // await page.waitForTimeout(20_000)
 // await ai('click "Multiple Choice Question"',aiArgs)
 // await ai('Click "SPECIFY TOPIC"',aiArgs)
 // await ai ('Click Fist value from the dropdown')
 // await ai('Enter "AIGenerated" in placeholder "Enter topic name" ',aiArgs)
//  await page.waitForTimeout(20_000)
 // await ai('Click "new"', aiArgs)
// await ai("Hit Enter button in keyboard",aiArgs)
  const text= await ai('What is the current url',aiArgs)
  expect(text).toContain("AIGenerated")
  await ai('Click Save',aiArgs)

  const afterSaveurl=await ai('What is the current url',aiArgs)
  console.log(afterSaveurl)

  
  
  const firstQuestion= await ai('What is first Q. under "All Question"',aiArgs)
  console.log(firstQuestion)
  //await page.waitForTimeout(20_000)
  console.log(firstQuestion)
  expect(firstQuestion).toContain("Question Text")
 






})
