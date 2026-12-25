# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: testcases\Account-Creation.spec.ts >> Verify Account creation with valid credential
- Location: tests\testcases\Account-Creation.spec.ts:4:1

# Error details

```
RangeError: Maximum call stack size exceeded
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - link "Skip to main content" [ref=e2] [cursor=pointer]:
    - /url: "#main"
  - main [ref=e3]:
    - heading [level=1] [ref=e4]
    - generic [ref=e10]:
      - generic [ref=e12]:
        - heading "Sorry, you are not permitted to visit this site" [level=2] [ref=e13]
        - generic [ref=e17]:
          - paragraph [ref=e18]: You have attempted to access a web page that violates Capgemini�s Internet Security Policy and has been restricted.
          - paragraph [ref=e19]: "Category: Online Shopping You tried to visit: https://www.camposcoffee.com/"
          - paragraph [ref=e20]:
            - text: If you have any specific business need to require access, please submit exception approval request through ServiceCentral
            - link "here" [ref=e21] [cursor=pointer]:
              - /url: https://servicecentral.capgemini.com/sc?id=sc_order_guide&sys_id=7371b93fdbfc30907b72043bd39619d9&table=sc_cat_item&searchTerm=Web%20content
            - text: .
          - paragraph [ref=e22]:
            - text: If you believe the page was blocked in error, you can raise an incident under Contextual Access via ServiceCentral
            - link "here" [ref=e23] [cursor=pointer]:
              - /url: https://servicecentral.capgemini.com/sc?id=sc_cat_item&sys_id=bf696743dbb94c10be58294505961918
            - text: .
      - paragraph [ref=e25]:
        - text: Need help? Contact our support team at
        - link "ithelp.global@capgemini.com" [ref=e26] [cursor=pointer]:
          - /url: mailto:ithelp.global@capgemini.com
```

# Test source

```ts
  1  | import {Locator, Page, expect} from '@playwright/test';
  2  | import { config } from '../../tempconfig/env.config';
  3  | export class RandomUtil {
  4  |     readonly page: Page;
  5  |     readonly commonUtil: RandomUtil;
  6  | 
> 7  |     constructor(page: Page) {
     |                ^ RangeError: Maximum call stack size exceeded
  8  |         this.page = page;
  9  |         this.commonUtil = new RandomUtil(page);
  10 |     }
  11 | 
  12 |     generateRandomNumber(min: number, max: number): number{
  13 |         return Math.floor(
  14 |         Math.random() * (max-min + 1)) + min;
  15 |     }
  16 | 
  17 |     generateRandomString(no : number) : string{
  18 |         const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
  19 |         let result = "";
  20 |         for (let i=0; i <no; i++){
  21 |             result += characters.charAt(
  22 |                 Math.floor(Math.random() * characters.length)
  23 |             );
  24 |         }
  25 |     return result;
  26 |     }
  27 | 
  28 |     generateRandomEmail(): string{
  29 |         return `test${Date.now()}@example.com`;
  30 |     }
  31 | }
```