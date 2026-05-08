
const cart = [
  { name: 'Book', price: 15, qty: 2 },
  { name: 'Pen', price: 3, qty: 5 },
  { name: 'Notebook', price: 8, qty: 1 },
  { name: 'Backpack', price: 45, qty: 1 },
];

const getTotalCost = () => cart.reduce((sum, item) => sum + item.price * item.qty, 0);
const findItem = (name) => cart.find(item => item.name === name);
const printCart = () => cart.forEach(item => console.log(`${item.name} — qty: ${item.qty} — $${item.price} each`));

console.log(getTotalCost());
console.log(findItem('Backpack'));
console.log(findItem('Chair'));
printCart();
