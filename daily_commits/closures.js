// Closures - React hooks ka internal secret
function createCounter() {
  let count = 0; // private variable

  return function increment() {
    count++;
    return count;
  };
}

const counter = createCounter();
console.log(counter()); // 1
console.log(counter()); // 2
console.log(counter()); // 3

// Har call ka apna alag closure
const counter2 = createCounter();
console.log(counter2()); // 1 (naya count shuru)

// Practical use: once function
function once(fn) {
  let called = false;
  let result;
  return (...args) => {
    if (!called) {
      called = true;
      result = fn(...args);
    }
    return result;
  };
}
