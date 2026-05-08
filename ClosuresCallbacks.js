function makeCounter() {
  let count = 0;
  return () => count++;
}

function makeGreeter(greeting) {
  return (name) => console.log(`${greeting}, ${name}!`);
}

function runTwice(callback) {
  callback();
  callback();
}

function applyToAll(arr, callback) {
  const result = [];
  for (let i = 0; i < arr.length; i++) {
    result.push(callback(arr[i]));
  }
  return result;
}

const counter = makeCounter();
console.log(counter());
console.log(counter());
console.log(counter());

const greetHello = makeGreeter('Hello');
greetHello('Amina');
greetHello('Pauline');

runTwice(() => console.log('hi'));
console.log(applyToAll([1, 2, 3, 4], n => n * 10));
