// 2. Write the function camelize(str) that changes dash-separated words like “my-short-string” into camel-cased “myShortString”.
export function camelize(str) {
    return str
        .split('-')
        .reduce((acc, word) => acc + word[0].toUpperCase() + word.slice(1))
}

// 3. gets an array arr, looks for elements with values higher or equal to a and lower or equal to b and return a result as an array. The function should not modify the array. It should return the new array.
export function filterRange(arr, a, b) {
    return arr
        .filter((val) => (val >= a && val <= b))
} 

// 4. gets an array arr and removes from it all values except those that are between a and b. The test is: a ≤ arr[i] ≤ b. The function should only modify the array. It should not return anything. 
export function filterRangeInPlace(arr, a, b) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] < a || arr[i] > b) {
            arr.splice(i, 1);
            i--;
        }
    }
}

// 5. sort a random array in decreasing order
export function decreaseOrder(arr) {
    return arr.sort((a, b) => b - a)
}

// 6. We have an array of strings arr. We’d like to have a sorted copy of it, but keep arr unmodified. Create a function copySorted(arr) that returns such a copy.
export function copySorted(arr) {
    return [...arr].sort()
}

// 7. Let arr be an array. Create a function unique(arr) that should return an array with unique items of arr.
export function unique(arr) {
    let set = [];
    for (let str of arr) {
        if (!set.includes(str)) {
            set.push(str)
        }
    }
    return set
}

// 8. Write a function that simply repeats the string a given number of times: repeatString('hey', 3) // returns 'heyheyhey'. This function will take two arguments, string and num. If num is a negative number, return the string 'ERROR' instead.
export function repeatString(string, num) {
    let res = '';
    for (let i = 0; i < num; i++) {
        res += string;
    }
    return res
}

// 9. Pretty simple, write a function called `reverseString` that returns its input string, reversed!
export function reverse(string) {
    return string
        .split('')
        .reverse()
        .join('')
}

// 10. Implement a function that takes an array and some other arguments then removes the other arguments from that array: ex: removeFromArray([1, 2, 3, 4], 3); should remove 3 and return [1,2,4]
function removeFromArray(arr, ...args) {

}

// 11. Implement a function that takes 2 positive integers and returns the sum of every integer between (and including) them
function sumAll(min, max) {
    
}