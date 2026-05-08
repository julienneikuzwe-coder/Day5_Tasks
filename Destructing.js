
const user = { name: 'Amina', age: 22, city: 'Kigali', country: 'Rwanda' };

const { name, age, city } = user;
const greeting = `Hello, my name is ${name}. I am ${age} years old and I live in ${city}.`;
const updatedUser = { ...user, city: 'Nairobi', role: 'student' };

console.log(greeting);
console.log(updatedUser);
console.log(user.city);
