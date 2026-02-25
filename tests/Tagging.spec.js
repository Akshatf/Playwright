import {test, expect } from '@playwright/test';

test('Test1@sanity', async({page})=>{
        console.log('test 1')
})
test('Test 2@sanity', async({page})=>{
        console.log('test 2')
})
test('Test 3@regression', async({page})=>{
        console.log('test 3')
})
test('Test 4@regression', async({page})=>{
        console.log('test 4')
})
test('Test5@sanity@regression', async({page})=>{
        console.log('test 5')
})
test('Test 6@regression@sanity', async({page})=>{
        console.log('test 6')
})



// test have tags and we can run them them together which have same 

// npx playwright test Tagging.spec.js --project=chromiun --grep '@sanity'
// -- all with sanity 1,2,5

// npx playwright test Tagging.spec.js --project=chromiun --grep '@sregression'
// all with regression 3,4,5

//npx playwright test Tagging.spec.js --project=chromiun --grep '@regression@sanity'
// all with both (sequence should be same) only 6

// npx playwright test Tagging.spec.js --project=chromiun --grep '@sanity' --grep-invert '@regression'
// if we want to have only not sanity not regression 

