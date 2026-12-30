//Date : 18- 11 - 2026
/* 
TOPIC: Navigation methods
------------------------------------------------------------------------------------
1   page.goto()
2   page.goBack()
3   page.goForward()
4   page.reload()

TOPIC: Page information methods => Getting or extracting information from browser
------------------------------------------------------------------------------------
1   page.title()
2   page.url()
3   page.content()
4   page.viewportSize()
5   page.isClosed()


TOPIC: Browser information methods
-------------------------------------------------------------------------------------
1  browser.browserType()
2  browser.version()
3  browser.isConnected()
4  browser.contexts()


TOPIC: Supported methods
-------------------------------------------------------------------------------------





*/

import { test, expect } from '@playwright/test'


/* 

 1) page.goto(url)
 2) page.goto(url,options)
    page.goto(url,{})

 */

test('Test1', async ({ page,browser }) => {

    let response = await page.goto("https://www.flipkart.com/", {

        timeout: 10_000,      // generally we should not use it
        waitUntil: "load"
    });

    //1.  load wait until entire page is loaded 
    //2. domcontentloaded wait until the dom is loaded  
    //3. networkidle wait until all the network calls are completed liek from api to server  
    //4. commit wait until initial document is loaded

    console.log(response?.status());   // ? is only for positive response we are going to grt the response if the url is not loaded properly then null will be returned by the goto methods

    // Second url in same page
    await page.goto("https://www.amazon.in/", {
        waitUntil: "load"
    });

    //maximize
    await page.setViewportSize({ width: 1920, height: 1080 });

    /*     
        TOPIC: Navigation methods
    ------------------------------------------------------------------------------------
        1   page.goto()
        2   page.goBack()
        3   page.goForward()
        4   page.reload()
    */

    //page.goback()
    await page.goBack({ waitUntil: "load" });


    // Page.goforward
    await page.goForward({ waitUntil: "load" })


    // Page.reload
    await page.reload({ waitUntil: "load" });

    /* TOPIC: Page information methods => Getting or extracting information from browser
------------------------------------------------------------------------------------
       1   page.title()
       2   page.url()
       3   page.content()
       4   page.viewportSize()
       5   page.isClosed() */

    //Page.title();
    let pagetitle: string = await page.title();
    console.log(pagetitle);

    //assertion
    expect(pagetitle).toBe('Online Shopping site in India: Shop Online for Mobiles, Books, Watches, Shoes and More - Amazon.in');

    //page url
    let pageurl: string = await page.url();   // for page .url we no need to give await also because it is not returning promise it is returning only string 
    console.log('Current page url' + pageurl);

    //page.content
    let pagecontent = await page.content();  // it will return entire html document  // in real time not useful
    //console.log(pagecontent);


    //page view port size
    let windowsize = await page.viewportSize();
    console.log(windowsize);

    //page.close
    //await page.close();

    //page.closed
    console.log(page.isClosed());


    /* TOPIC: Browser information methods
-------------------------------------------------------------------------------------
       1  browser.browserType()
       2  browser.version()
       3  browser.isConnected()
       4  browser.contexts() 
     */

       //BrowserType
       const browserttype = browser.browserType();
       let browsername:string = browserttype.name();
       console.log('Browser name: '+ browsername);  // chromium


       //browser.version
       const browserversion:string = browser.version();
       console.log('Browser Version: '+ browserversion);

       //browser.isconnected
       const browserconnected:boolean = browser.isConnected();
       console.log('Browser Connected: '+browserconnected);  

       const context1 = await browser.newContext();
       //const context2 = await browser.newContext();


       //browser.context
       const browsercontext = browser.contexts();
       console.log('Browser Context: '+browsercontext.length);
       
       
       



       


     








});

