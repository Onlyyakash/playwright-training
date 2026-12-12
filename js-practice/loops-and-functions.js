// Loops and Functions (Declaration, Expression, Arrow Function)

function sumUpTo(limit) {
  let total = 0;
  for (let i = 1; i <= limit; i++) {
    total += i;
  }
  return total;
}

const isEven = (num) => num % 2 === 0;

function printTestCases(modules) {
  let index = 0;
  while (index < modules.length) {
    console.log(`Module ${index + 1}: ${modules[index]}`);
    index++;
  }
}

console.log('Sum 1..10:', sumUpTo(10));
console.log('Is 14 even?', isEven(14));
printTestCases(['Login', 'Admin', 'MyInfo', 'Train Search']);
