const products = [
  { name: 'Laptop', price: 1200, inStock: true },
  { name: 'Mouse', price: 25, inStock: true },
  { name: 'Monitor', price: 300, inStock: false },
  { name: 'Keyboard', price: 75, inStock: true },
  { name: 'Webcam', price: 90, inStock: false },
];

const getNames = () => products.map(p => p.name);
const getAvailable = () => products.filter(p => p.inStock);
const getExpensive = () => products.filter(p => p.price > 100);

console.log(getNames());
console.log(getAvailable());
console.log(getExpensive());
