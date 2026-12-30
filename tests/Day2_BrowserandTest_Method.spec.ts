/*
==================================================================================== 
TOPIC: 1. Browser, Browser Context and Page
====================================================================================

Playwright provides diffrent architectures to interact with browser these architectures are called Browser, Browser Context and Page

*/

//[test] is test method   // [expect] is Assertion library   // [chromium] to launch chromium binary
import { test, expect, chromium } from '@playwright/test'

// Test Method it will take two parameters it will take other parameters too 
// test('testcase name','arrow function')
// normal arrow function for execution we have to call it but test() no need to call it by default your playwright runner will call it automatically

    test('Launching chromium', async () => {
        console.log('this is first program');


    /*

    SUBTOPIC: Browser
-------------------
=> Browser is nothing but its a actual browser instance launched by playwright
   - Binaries
   - real browser

=> when u launch a browser using playwright it starts the browser process that is called a browser.



If you are creating a playwright test, Playwright test should follow some naming conversion then only it will identify the test
1. .spec.ts
2. .ts

if we dont specify .spec.ts it wont be identified as a test


*/

    //launch chrouim browser [if a method is taking options we are going to write it in the form of object]
    let browser = await chromium.launch({
        headless: true,
    });

    /* 
    SUBTOPIC: Browser context 
    ------------------------------
    It is seperate browser session created inside a browser => when ever we open a new tab
      so we have created a browser with seperate memory, cookies, local storge, cache, session
      each new tab is a new context
    */

    // bowser context 1
    let context1 = await browser.newContext();

    // bowser context 2
    let context2 = await browser.newContext();



    // SUBTOPIC: Page
    /*  Creation of Browser page => individual browser tab within the browser context
     A browser context can contain multiple tabs within the browser context
    */
    let page1 = await context1.newPage();
    let page2 = await context1.newPage();

    //Now we are going to interact with browser

    await page1.goto("https://www.flipkart.com/");

    await page2.goto("https://www.amazon.in/");

});

// without creating browser context we will not be able to see the browser instance

// wen can launch chorium in two ways 1. headless and 2. headed mode [if we dont provide anything by default it will be launced in headless mode]

// In test folder we are able to write only test scripts

// If we run this through terminal it will run in all the browser which we have mentioned in config file under projects

// all the browser interaction will be asynchoronus
// asynchoronus means there will be a chance that it will be executed parallely it wont wait unit a particular step is completed so for that we are going to use await 



test('Launching chromium fixture' , async ({page}) => {
    await page.goto('https://www.youtube.com/');
});


/*

TOPIC: 2. Test Methods

*/

