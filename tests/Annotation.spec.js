import {test,expect} from '@playwright/test'

test.only('test1',async ({page})=>{
    console.log('test 1')
})
// skip with condition
test('test2',async ({page, browserName})=>{
    console.log('test 2')
    if(browserName==='chromium'){
        test.skip();
    }
})

//fixme

test('Mobile test', async ({ page, browserName }) => {
  test.fixme(browserName === 'webkit', 'Not working in WebKit');

  await page.goto('https://example.com');
});

test('test2',async ({page, browserName})=>{
    console.log('test 2')
    // test pass -> if the browser is not chromium ( condition and expected both are fail) so test pass
    // test fail -> if the browser is chromium (condition is passed and we're expecting it to be fail)
    if(browserName==='chromium'){
        test.fail();
    }
})


test('test2',async ({page, browserName})=>{
    test.fail() // our expectation is test will fail
    expect(1).toBe(2) // condtion will fail means our expectation was true so test will pass
    expect(1).toBe(1) // condition will pass and we were expecting it to fail so our test will fail
})


test('test2',async ({page, browserName})=>{
    test.slow() // mark test as slow and time will be triple for execution
    setTimeout(5000) // setting time expilitly

})

