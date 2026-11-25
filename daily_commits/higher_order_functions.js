// Higher order functions + callbacks
// Function jo function return kare
const multiply = (a) => (b) => a * b;
const double = multiply(2);
const triple = multiply(3);
console.log(double(5)); // 10
console.log(triple(5)); // 15

// Callback example
const process = (input, callback) => {
  return callback(input);
};
console.log(process(10, (x) => x * x)); // 100

// Custom HOF: array ke items ko transform karo
function withLogging(fn) {
  return (...args) => {
    console.log('Calling with:', args);
    return fn(...args);
  };
}
const loggedAdd = withLogging((a, b) => a + b);
console.log(loggedAdd(2, 3));
