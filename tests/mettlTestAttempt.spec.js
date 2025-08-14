
import { test,expect } from '@playwright/test'
import { ai } from '@zerostep/playwright'
import { after } from 'node:test';

test('Mettl QuestionCreation', async ({ page }) => {

  test.setTimeout(120_000)
  await page.goto('https://tests.mettl.pro/v2/authenticateKey/8i1jgb4ohs')

  // An object with page and test must be passed into every call
  const aiArgs = { page, test }
  await page.waitForTimeout(20_000)
  await ai('Click Proceed', aiArgs)
  await ai('Click Proceed', aiArgs)
  await ai('Enter "ai@k" in the Email Address', aiArgs)
  await ai('Enter "AI" in the First Name',aiArgs)
  await ai ('Click checkbox',aiArgs)
  await page.mouse.down();
  page.locator('xpath =//button[@type="submit"]').click
  await page.waitForTimeout(20_000)
//  await ai ('Click Submit Button present in the below checkbox',aiArgs)
  await ai ('Click Start Test',aiArgs)
  await ai ('Click Proceed to Test',aiArgs)

  const registerCandidateUrl= await ai('What is the current url',aiArgs)
  expect(registerCandidateUrl).toContain("register-candidate")
  await ai('Click Save',aiArgs)

  const afterStartTest=await ai('What is the current url',aiArgs)
  console.log(afterStartTest)

  
  
  const firstQuestion= await ai('What is first Question',aiArgs)
  console.log(firstQuestion)
  expect(firstQuestion).toContain("Question Text")
 

  





})
