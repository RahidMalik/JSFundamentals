// Destructuring - Object
const user = { name: 'Rahid', age: 22, city: 'Rawalpindi' };
const { name, age, city } = user;
console.log(name, age, city);

// Destructuring with rename + default
const { name: userName, country = 'Pakistan' } = user;
console.log(userName, country);

// Nested destructuring
const profile = { user: { email: 'test@mail.com' } };
const { user: { email } } = profile;
console.log(email);
