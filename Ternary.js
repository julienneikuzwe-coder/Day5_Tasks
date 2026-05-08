
const isLoggedIn = true;
const hasMessages = false;
const username = 'Pauline';

const welcomeMessage = isLoggedIn ? `Welcome back, ${username}!` : 'Please log in.';
console.log(welcomeMessage);

hasMessages && console.log('You have new messages!');

// utils.js simulation
function add(a, b) { return a + b; }
function multiply(a, b) { return a * b; }

console.log(add(3, 4));
console.log(multiply(3, 4));
