// 2.
function camelize(str) {
    return str
      .split('-')
      .reduce((acc, word) => acc + word[0].toUpperCase() + word.slice(1))
}

// OR
function camelize(str) {
    return str
      .split('-')
      .map((word, index) => index == 0 ? word : word[0].toUpperCase() + word.slice(1))
      .join('')
}

// 3. 
function filterRange(arr, a, b) {
    return arr
      .filter(num => (num >= a && num <= b))
}

// 4.
function filterRangeInPlace(arr, a, b) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] < a || arr[i] > b) {
      arr.splice(i, 1);
      i--;
    }
  }
}

// 5.
function decreaseOrder(arr) {
  return arr
    .sort()
    .reverse()
}

// 6. 
function copySorted(arr) {
  return [...arr].sort()
}

// 7. 
function unique(arr) {
  let set = [];
  for (let str of arr) {
    if (!set.includes(str)) {
      set.push(str)
    }
  }
  return set
}

// 8.
function repeatString(string, num) {
  let res = '';
  for (let i = 0; i < num; i++) {
    res += string;
  }
  return res
}

// 9. 
function reverse(string) {
  return string
    .split('')
    .reverse()
    .join('')
}

// 10. 
function removeFromArray(arr, ...args) {
    return arr.filter((num) => !args.includes(num))
}

// 11. 
function sumAll(min, max) {
  let res = 0
  for (let i = min; i <= max; i++) {
    res += i
  }
  return res
}



