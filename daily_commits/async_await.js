// Promises aur Async/Await
// Promise basic
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// async/await - modern tareeqa
async function fetchData() {
  console.log('Fetching...');
  await delay(1000);
  return { id: 1, name: 'Ali' };
}

fetchData().then((data) => console.log('Got:', data));

// try/catch/finally with async
async function safeFetch() {
  try {
    const res = await fetch('https://jsonplaceholder.typicode.com/todos/1');
    const data = await res.json();
    console.log(data.title);
  } catch (err) {
    console.error('Error:', err.message);
  } finally {
    console.log('Done');
  }
}

safeFetch();
