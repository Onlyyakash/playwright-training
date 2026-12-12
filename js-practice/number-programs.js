// Common Number & Logic Programs (Fibonacci, Prime, Palindrome, Factorial)

function fibonacci(terms) {
  const series = [0, 1];
  for (let i = 2; i < terms; i++) {
    series.push(series[i - 1] + series[i - 2]);
  }
  return series.slice(0, terms);
}

function isPrime(n) {
  if (n < 2) return false;
  for (let i = 2; i <= Math.sqrt(n); i++) {
    if (n % i === 0) return false;
  }
  return true;
}

function isPalindrome(value) {
  const str = String(value).toLowerCase();
  return str === str.split('').reverse().join('');
}

function factorial(n) {
  let result = 1;
  for (let i = 2; i <= n; i++) {
    result *= i;
  }
  return result;
}

console.log('Fibonacci (8):', fibonacci(8));
console.log('Is 17 prime?', isPrime(17));
console.log('Is "madam" palindrome?', isPalindrome('madam'));
console.log('Factorial of 5:', factorial(5));
