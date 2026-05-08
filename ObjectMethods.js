
const scores = { Alice: 88, Bob: 72, Cecile: 95, David: 60, Eveline: 81 };

const keys = Object.keys(scores);
const values = Object.values(scores);
const average = (values.reduce((sum, v) => sum + v, 0) / values.length).toFixed(1);

console.log(keys);
console.log(values);
console.log("Class average:", average);

const entries = Object.entries(scores);
const mapped = entries.map(([name, score]) => `${name}: ${score}`);
console.log(mapped);

const sorted = entries.sort((a, b) => b[1] - a[1]);
console.log(sorted);
