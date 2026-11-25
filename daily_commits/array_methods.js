// Array methods: map, filter, find, reduce
const users = [
  { id: 1, name: 'Ali', active: true },
  { id: 2, name: 'Sara', active: false },
  { id: 3, name: 'Ahmed', active: true },
];

// map - transform
const names = users.map((u) => u.name);
console.log(names); // ['Ali','Sara','Ahmed']

// filter - condition ke sath naya array
const activeUsers = users.filter((u) => u.active);
console.log(activeUsers.length); // 2

// find - pehla matching element
const sara = users.find((u) => u.name === 'Sara');
console.log(sara);

// reduce - single value
const totalIds = users.reduce((acc, u) => acc + u.id, 0);
console.log(totalIds); // 6
