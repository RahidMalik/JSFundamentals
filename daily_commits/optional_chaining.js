// Optional chaining (?.) aur Nullish coalescing (??)
const user = {
  name: 'Rahid',
  address: null,
};

// ?. - crash nahi hoga agar property exist na kare
console.log(user?.address?.city); // undefined
console.log(user?.profile?.bio); // undefined

// ?? - sirf null/undefined pe default deta hai
const theme = user?.theme ?? 'light';
console.log(theme); // 'light'

// || vs ?? difference
const count = 0;
console.log(count || 10); // 10 (0 falsy hai!)
console.log(count ?? 10); // 0 (0 valid value hai)
