import { test, expect } from '@playwright/test' 


test('Running Different binaries and browsers', async ({page}) => {   // Browser => Browsercontext => Page
   
    // At runtime playwright will create this page parameter at background
   await page.goto("https://www.amazon.in/");

   /* // Playwirht will automate 3 things
   1. UI => automating the browser and the elements present in the browser
   2. API
   3. DB
   4. K6 (Non functional testing performance)
 */

  // NOTEE: If we dont provide any browser or we are using fixtures then it will work on configuration file

  // in background playwright will identify like Browser => Browsercontext => Page

  



  // All the three test method will be identified

})


test('test2', async ({page}) => {   // Browser => Browsercontext => Page
      await page.goto("https://www.amazon.in/");
  });

    test('test3', async ({page}) => {   // Browser => Browsercontext => Page
      await page.goto("https://www.amazon.in/");
  });


  // In every test seperate page class/object will be created all these pages will be different