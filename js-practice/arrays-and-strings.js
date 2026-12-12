// Arrays and Strings Practice

const testSuites = ['Smoke', 'Sanity', 'Regression', 'Integration'];

testSuites.push('End-to-End');
const upperSuites = testSuites.map((suite) => suite.toUpperCase());
const sSuites = testSuites.filter((suite) => suite.startsWith('S'));

console.log('All Suites:', testSuites);
console.log('Uppercase:', upperSuites);
console.log('Starts with S:', sSuites);

const rawStation = '  Pune Jn (PUNE)  ';
const cleaned = rawStation.trim();
const hasCode = cleaned.includes('PUNE');
const reversed = cleaned.split('').reverse().join('');

console.log('Cleaned:', cleaned);
console.log('Contains PUNE:', hasCode);
console.log('Reversed:', reversed);
