
import { test,expect } from '@playwright/test'
import { ai } from '@zerostep/playwright'
import { after } from 'node:test';

test('Mettl Test Attempt', async ({ page }) => {

  test.setTimeout(60_000)
  await page.goto('https://tests.mettl.pro/v2/authenticateKey/8i1jgb4ohs')

  // An object with page and test must be passed into every call
  const aiArgs = { page, test }
  await page.waitForTimeout(20_000)
  await ai('Click Proceed', aiArgs)
  await ai('Click Proceed', aiArgs)
  await ai('Enter "a32w@k" in the Email Address', aiArgs)
  await ai('Enter "AI" in the First Name',aiArgs)
  await ai ('Click checkbox',aiArgs)

  // Wait for Submit button to be enabled and click
    const submitBtn = page.getByRole('button', { name: /^Submit$/ });
    await expect(submitBtn).toBeEnabled();
    await submitBtn.click();

     // Wait for Start Test button and click
    const startTestBtn = page.getByRole('button', { name: /Start Test/i });
    await startTestBtn.click();

    // Wait for Proceed To Test button and click if present
    const proceedToTestBtn = page.getByRole('button', { name: /Proceed To Test/i });
    if (await proceedToTestBtn.isVisible({ timeout: 5000 }).catch(() => false)) {
      await proceedToTestBtn.click();
    }
  

  const afterStartTest=await ai('What is the current url',aiArgs)
  console.log(afterStartTest)

  
  
//   const firstQuestion= await ai('What is first Question',aiArgs)
//   console.log(firstQuestion)
//  // expect(firstQuestion).toContain("Question Text")

 const finishTestVis= await ai ('is Finish Test button visible',aiArgs)
 expect(finishTestVis).toBeTruthy()

 

  





})
