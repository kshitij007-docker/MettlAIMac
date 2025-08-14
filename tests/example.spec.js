// @ts-check
import { test, expect } from '@playwright/test';
import {ai} from '@zerostep/playwright'

test('AI Test Capailtity by kshitij', async ({ page }) => {
  const aiArgs ={page,test} //page = “the remote control for the browser tab.”

//test = “the clipboard where we note down what’s happening in this test and whether it passed or failed.”
  await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/offers'); //here await is used since java script is asynchronous and to avoid that error we need to write await

  const discountPrice=await ai("What is the Discount price of Tomato",aiArgs)
  //ai argument expects two argument first is your 'test' and second is page object associated with your test.Therefore 'aiArgs' array is created to provide info of test and current page

  expect(discountPrice).toEqual("26") //it is pure playwright assertion

   const price=await ai("What is the Price of Tomato",aiArgs)

   expect(price).toEqual("37")

  const difference= await ai("What is the value difference between discounPrice and price of tomato",aiArgs)
  expect(difference).toEqual("11")

  await page.goto("https://rahulshettyacademy.com/dropdownsPractise/")
  const blinking_text= await ai("Get blinking text in the page",aiArgs)
  expect(blinking_text).toEqual("Free Access to InterviewQues/ResumeAssistance/Material")

 const firstValue= await ai('Split ${blinking_text} with "/" and give 0th index value',aiArgs)
 expect(firstValue).toEqual("Free Access to InterviewQues")
 console.log(firstValue)
});
