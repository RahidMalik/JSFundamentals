// Ternary operator + logical AND (React conditional rendering pattern)
const isLoggedIn = true;
const isLoading = false;

// Ternary
const greeting = isLoggedIn ? 'Welcome back!' : 'Please login';
console.log(greeting);

// && shortcut - sirf tab render jab condition true
const showButton = isLoading === false && isLoggedIn;
console.log('Show button:', showButton);

// React JSX style simulation
const renderPage = () => {
  return isLoggedIn ? 'Dashboard' : 'LoginPage';
};
console.log(renderPage());
