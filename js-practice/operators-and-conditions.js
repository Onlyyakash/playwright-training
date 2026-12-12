// Operators and Conditional Statements

function evaluateTestResult(passed, total) {
  const percentage = (passed / total) * 100;
  let status;

  if (percentage === 100) {
    status = 'ALL PASSED';
  } else if (percentage >= 75) {
    status = 'MOSTLY PASSED';
  } else if (percentage >= 50) {
    status = 'NEEDS REVIEW';
  } else {
    status = 'FAILED BUILD';
  }

  return { passed, total, percentage: `${percentage.toFixed(1)}%`, status };
}

function getPriorityAction(severity) {
  switch (severity.toLowerCase()) {
    case 'critical':
      return 'Fix immediately (blocker)';
    case 'high':
      return 'Fix in current sprint';
    case 'medium':
      return 'Schedule for next release';
    default:
      return 'Log in backlog';
  }
}

console.log(evaluateTestResult(18, 20));
console.log('Critical bug:', getPriorityAction('Critical'));
console.log('Medium bug:', getPriorityAction('Medium'));
