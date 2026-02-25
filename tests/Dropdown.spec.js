//NA

const {test, expect} = require('@playwright/test')

test('dropdown',async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/');

    // select onlyone options from the available 

    // selcetoption is direct option avaible in which we can select the options from the multiple 
    // this will select the country as india    


    // MULTIPLE WAYS TO SELECT 

    // await page.locator("#country").selectOption({label : 'India'}) //label (visible text)
    // await page.locator("#country").selectOption({value : 'india'}) //value 
    // await page.locator("#country").selectOption({index : 5}) //index 
    // await page.locator("#country").selectOption('India') //(visible text directly)
    // await page.selectOption("#country",'India') 



    // Assersations
    // total numbers of options in dropdown

    // it will return all the options present in country
    // const options = await page.locator('#country option')
    // await expect(options).toHaveCount(10);

    //check num of options in dropdown and capture in array     

    const options = await page.$$('#country option')
    await expect(options.length).toBe(10)
    // console.log("Number of Options",options.length)

    // printing the options 
    // for (const option of options) {
    //     const text = await option.textContent()
    //     console.log(text)
    // }


    // check presese of value in option / dropdown

    // return all the option in string format
    const content = await page.locator('#country').textContent()
    // expect that it include that and return true and if not present than it will return false and test fails 
    await expect(content.includes('India')).toBeTruthy();


    // check presence using loop
    const presence = await page.$$('#country option')
    let status = false;
    for (const p of presence) {
        const text = await p.textContent()
        if(text.includes('France')){
            status = true;
            break;
        }
    }
    expect(status).toBeTruthy();

    // SELECT USING LOOP

    const presen = await page.$$('#country option')
    for (const p of presen) {
        const text = await p.textContent()
        if(text.includes('France')){
            await page.selectOption('#country',p)
            break;
        }
    }

    await page.waitForTimeout(5000);

})