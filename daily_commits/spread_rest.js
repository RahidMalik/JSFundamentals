// Spread operator examples
const arr1 = [1, 2, 3];
const arr2 = [...arr1, 4, 5];
console.log(arr2); // [1,2,3,4,5]

// Object spread (React state update pattern)
const state = { count: 0, theme: 'dark' };
const newState = { ...state, count: 1 };
console.log(newState);

// Rest operator - opposite of spread
function sum(...numbers) {
  return numbers.reduce((a, b) => a + b, 0);
}
console.log(sum(1, 2, 3, 4)); // 10
