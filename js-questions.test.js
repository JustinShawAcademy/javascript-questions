import { test, describe } from 'node:test';
import assert from 'node:assert'

import * as answers from './js-questions.js';

// 2.
test('camelize works correctly', () => {
  assert.strictEqual(answers.camelize("background-color"), "backgroundColor");
  assert.strictEqual(answers.camelize("list-style-image"), "listStyleImage");
  assert.strictEqual(answers.camelize("-webkit-transition"), "WebkitTransition"); 
});

// 3. LOOK INTO WHAT deepStrictEqual is! what is deep copy / shallow copy?
test('filterRange works correctly', () => {
    assert.deepStrictEqual(answers.filterRange([5, 3, 8, 1], 1, 4), [3, 1]);
})

// 4.
test('filterRangeInPlace works correctly', () => {
    const arr = [5, 3, 8, 1];
    const result = answers.filterRangeInPlace(arr, 1, 4);
    
    // check 1: arrays contain the same content
    assert.deepStrictEqual(arr, [3, 1])

    // check 2: the function should not return anything (it modifies in place)
    assert.strictEqual(result, undefined);
  });

// 5.
test('decreasingOrder works correctly', () => {
    const arr = [5, 2, 1, -10, 8, 24]
    const decreasedArr = [24, 8, 5, 2, 1, -10,]

    assert.deepStrictEqual(answers.decreaseOrder(arr), decreasedArr)
})

// 6. 
test('copySorted works correctly', (t) => {
    const arr = ["HTML", "JavaScript", "CSS"];
    const sorted = answers.copySorted(arr);

    // 3. Verify the result is sorted alphabetically
    assert.deepStrictEqual(sorted, ["CSS", "HTML", "JavaScript"]);

    // 4. Verify the original array is NOT modified
    assert.deepStrictEqual(arr, ["HTML", "JavaScript", "CSS"]);

    // 5. Verify the returned array is a new reference (not the same object)
    assert.notStrictEqual(sorted, arr);
});

// 7.
test('unique works correctly', () => {

    const strings = ["Hare", "Krishna", "Hare", "Krishna", "Krishna", "Krishna", "Hare", "Hare", ":-O"];
    const uniqueStrings = answers.unique(strings);
    
    // Test 1: We expect only one of each string. 
    // Note: The order usually depends on the first appearance, but generally, we just care that duplicates are gone.
    assert.deepStrictEqual(uniqueStrings, ["Hare", "Krishna", ":-O"]);

    // Test 2: Standard case with numbers
    const numbers = [1, 2, 2, 3, 1, 4];
    assert.deepStrictEqual(answers.unique(numbers), [1, 2, 3, 4]);

    // Test 3: Ensure original array is not modified
    assert.deepStrictEqual(strings, ["Hare", "Krishna", "Hare", "Krishna", "Krishna", "Krishna", "Hare", "Hare", ":-O"]);

    // Test 4: Empty array should return empty array
    assert.deepStrictEqual(answers.unique([]), []);
})

