// JavaScript Variables and Data Types Basics

const trainerName = 'Akash'; // string
let trainingMonths = 2; // number
const isAutomated = true; // boolean
let pendingTask; // undefined
const emptyValue = null; // null

const skills = ['Manual Testing', 'JavaScript', 'Playwright', 'POM']; // array
const profile = {
  role: 'QA Automation Trainee',
  framework: 'Playwright',
  pattern: 'Page Object Model',
}; // object

console.log('Name:', trainerName, '| Type:', typeof trainerName);
console.log('Duration (months):', trainingMonths, '| Type:', typeof trainingMonths);
console.log('Automated:', isAutomated, '| Type:', typeof isAutomated);
console.log('Undefined:', pendingTask, '| Null:', emptyValue);
console.log('Skills:', skills);
console.log('Profile:', profile);
