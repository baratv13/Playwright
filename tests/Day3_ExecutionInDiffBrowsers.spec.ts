/* 

Step 1: Created a repository => It is kind of folder
        local folder => github
        convert a local folder to local git => git init

        local git will have 3 things
        1. working area => vs code => the status of git will be untracted
        2. staging area => (git add files.) => the status will be tracked but not commited
        3. locat git repo => the status will be clean
        4. push to git hub


NOTEE: Git commands
-----------------------------------------------------------------------
1. Git init                   => to get the local git
2. git add .                  => to add all the files to staging area
3. git commit -m 'message'    => to commit all the files to local git
4. git remote add origin      https://github.com/baratv13/Playwright.git
5. git remote -v              => we can get fetch and push url
6. git branch                 => to view in which branch the code is there
7. git push -u origin master  

*/

import { test, expect, chromium, firefox, webkit } from '@playwright/test'

test('Launching chromium', async () => {
    console.log('this is first program');

    let chromeBrowser = await webkit.launch({
        //channel:'msedge',
        headless: false
    });

    // bowser context 1
    let context1 = await chromeBrowser.newContext();

    // bowser context 2
    let context2 = await chromeBrowser.newContext();

    let page1 = await context1.newPage();
    let page2 = await context2.newPage();

    await page1.goto("https://www.flipkart.com/");
    await page2.goto("https://www.amazon.in/");

});

