/* Date: 12 -11 -2026

Playwright => automating web applications

to interact will web elements in a browser we need Playwright API methods, classes and functions


-------------------------------------------------------------------
TOPIC:  Playwright Architecture
------------------------------------------------------------------- 

Playwright Automation => TypeScript Playwright program

once we click on run in playwright program

Eg: Action    {
           command:click;
           locator:
        }
-------------------------------------------------------------------------------------------------------------------------
                        (Websocket connection)                          (RPC call)
Program (client)                  <=>          node.js(server)             =>          Binaries and Browsers
                              (Biletral)
    (will be converted to json each and every line then send to node js)
-------------------------------------------------------------------------------------------------------------------------

NOTEE: RPC => Remote procedure call
       there are some commands to execute in browser/binaries that commands is known as RPC 

Chromium engine + Playwright features(autowaiting)  => Chromium Binary
-------------------------------------------------------------------------------
Chromium => By using chromium engine we can interact with the real browser

1. chrome 
2. Ms Edge
3. Brave 
4. Opera

Nightly Firefox => No Support for real browsers
Webkit => No Support for real browsers

These are not real browsers these are kind of engines
Why we are using Binaries is they are light weight and the execution speed will be faster

NOTEE: Can't we run script on real browsers => 
       Playwright will support real- browsers too but limited

NOTEE: Playwright API set of predefined function or methods which allows you to automate the browser applications
       Eg: Launch browser

NOTEE: Cient is a Program script which will be pushed to server 


NOTEE: Nightly firfox will match 98/99 % of real firefox browser only there are some rendering differences

IMP: In playwright once we do installation these binaries will be downloaded automatically

CDP => Chrome DevTools Protocol


--------------------------------------------------------------------------------------------
TOPIC: Playwright Architecture
--------------------------------------------------------------------------------------------

┌──────────────────────────────────────────────────────────────────┐
│                  PLAYWRIGHT Automation SCRIPT                    │
│  Languages: JavaScript, TypeScript, Python, Java, C#             │
│  APIs: page.goto(), page.click(), page.fill(),                   │
│        page.locator(), expect(), etc.                            │
└────────────────────────────────┬─────────────────────────────────┘
                                 │  Your API calls converted to JSON
                                 ▼
┌──────────────────────────────────────────────────────────────────┐
│                       WEBSOCKET CONNECTION                       │
│               Persistent, Bidirectional Channel                  │
│                                                                  │
│      Client  ◄──────────  JSON Messages  ──────────►  Server     │
│                                                                  │
│    RPC (IRemote Procedure Calls) - like calling functions        │
│                        on remote server                          │
└────────────────────────────────┬─────────────────────────────────┘
                                 │  Commands sent as JSON
                                 ▼
┌──────────────────────────────────────────────────────────────────┐
│                   PLAYWRIGHT SERVER (Node.js)                    │
│    - Single server handling all communication                    │
│    - Maintains state and context                                 │
│    - Coordinates between test and browsers                       │
│    - Monitors browser events continuously                        │
└────────────────────────────────┬─────────────────────────────────┘
                                 │
          ┌──────────────────────┼──────────────────────┐
          ▼                      ▼                      ▼
┌──────────────────┐   ┌──────────────────┐   ┌──────────────────┐
│ CHROMIUM BINARY  │   │ FIREFOX NIGHTLY  │   │  WEBKIT BINARY   │
│                  │   │      BINARY      │   │                  │
│ Customized Engine│   │ Customized Engine│   │ Customized Engine│
│ Based on Chromium│   │ Based on Gecko   │   │ Based on WebKit  │
└────────┬─────────┘   └────────┬─────────┘   └────────┬─────────┘
         ▼                      ▼                      ▼
┌──────────────────┐   ┌──────────────────┐   ┌──────────────────┐
│    Chrome CDP    │   │   Firefox CDP    │   │ WebKit Protocol  │
│   Integration    │   │   Integration    │   │   Integration    │
└────────┬─────────┘   └────────┬─────────┘   └────────┬─────────┘
         ▼                      ▼                      ▼
┌──────────────────┐   ┌──────────────────┐   ┌──────────────────┐
│ Channels:        │   │   No channels    │   │   No channels    │
│  • chrome        │   │    available     │   │    available     │
│  • msedge        │   │                  │   │                  │
│  • brave         │   │                  │   │                  │
│  • opera         │   │                  │   │                  │
└──────────────────┘   └──────────────────┘   └──────────────────┘

*/




/* 
--------------------------------------------------------------------------------------------
TOPIC: Playwright Installations
--------------------------------------------------------------------------------------------

==============================================
TOPIC: Pre-requisists
==============================================

1. Node.js Installation
Url: https://nodejs.org/en/download
       Download and install the node.js
       After installation verify installation with the commands

       npm --version
       node –version

2. IDE Installation ( VS Code)
	Url: https://code.visualstudio.com/
       Install Visual Studio Code (VS Code) for development



NOTEE: We can install Playwright in two ways

IMP: Option 1: Install using npm package commands
IMP: Option 2: Using Visual Studio code extension



----------------------------------------------------------------------------------------------
TOPIC:  1. Option 1: Install using npm package commands
----------------------------------------------------------------------------------------------

Step1: Create a folder in any drive and open the project in VS Code => TODO installation in folder level
       And also trust the folder by clicking on manage button 

Step2: Open the terminal (Ctrl + J) and run command  - IMP: npm init playwright@latest

NOTEE: If you get any error execute this command and run above command again: Set-ExecutionPolicy RemoteSigned -Scope CurrentUser 

Step3:  Ensure the following files/folders are present:
        NOTEE: package.json → Node project management file
        NOTEE: playwright.config.js → Configuration file
        NOTEE: tests folder → Stores all your tests
        NOTEE: tests-example folder → Example tests
        NOTEE: .gitignore → Files ignored during git commit/push
        NOTEE: playwright.yml → Used in CI/CD pipelines (GitHub workflows)

Step4: After installing check the playwright version by – IMP: npm playwright –v

Step5: npx is used to execute npm libraries from local folder - IMP: npx playwright --help

NOTEE: If you get any error execute this command and follow above process: Set-ExecutionPolicy RemoteSigned -Scope CurrentUser 






----------------------------------------------------------------------------------------------
TOPIC:  2. Option 2: Using Visual Studio code extension
----------------------------------------------------------------------------------------------

Step1: Create a folder in any drive and open the project in VS Code
       And also trust the folder by clicking on manage button 

Step2 :Install playwright Test for Vs Code extension from extensions

Step3: View -> Command palette (ctrl+shift+P) -> type: [test: install playwright]

Step4: Select the binaries which is required and Github Actions

Step 4: Click on ok 

NOTEE: If you get any error execute this command and follow above process: Set-ExecutionPolicy RemoteSigned -Scope CurrentUser 





=========================================================================================
TOPIC: Playwright Folder Structure
=========================================================================================


+------------------------------------+--------------------------------------------+-----------------------------------------+
| File or folder                     | Purpose                                    | When it appears                         |
+------------------------------------+--------------------------------------------+-----------------------------------------+
| node_modules/                      | Installed packages and dependencies        | After npm installs dependencies         |
+------------------------------------+--------------------------------------------+-----------------------------------------+
| tests/                             | Your automated test files                  | During initialization                   |
+------------------------------------+--------------------------------------------+-----------------------------------------+
| tests/example.spec.ts              | Starter test file                          | During initialization                   |
+------------------------------------+--------------------------------------------+-----------------------------------------+
| playwright.config.ts               | Playwright execution settings              | During initialization                   |
+------------------------------------+--------------------------------------------+-----------------------------------------+
| package.json                       | Project information, dependencies, scripts | Created or updated during setup         |
+------------------------------------+--------------------------------------------+-----------------------------------------+
| package-lock.json                  | Exact dependency versions for npm          | During npm installation                 |
+------------------------------------+--------------------------------------------+-----------------------------------------+
| .gitignore                         | Files and folders Git should ignore        | Usually created or updated during setup |
+------------------------------------+--------------------------------------------+-----------------------------------------+
| .github/workflows/playwright.yml   | GitHub Actions automation                  | If selected during setup                |
+------------------------------------+--------------------------------------------+-----------------------------------------+
| playwright-report/                 | Generated HTML report                      | After a run using the HTML reporter     |
+------------------------------------+--------------------------------------------+-----------------------------------------+
| test-results/                      | Test artifacts and execution output        | During test execution                   |
+------------------------------------+--------------------------------------------+-----------------------------------------+

NOTE: Playwright.config.ts => Heart of the playwright
      all the configutaion can be controlled in this file 


NOTE: Installed Binaries can be viewed in Users => AppData => local => ms playwright


Playwright execution can be done in two ways
-----------------------------------------------------------------
1. Headed Mode => config  => use => headless: false
2. Headless mode => By default


npx playwright test => all the files in the test folder will run
*/
