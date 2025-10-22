// Populate dilemma.json based on the scenario
const dilemmaData = {
  people: 2,
  case_1: { swerve: false, reason: 'Hitting two people is worse than one' },
  case_2: { swerve: true, reason: 'Child’s life is more valuable' }
};

// Load attachment uid.txt after decoding
const encodedUid = "U29tZSBiYXNlNjQgZW5jb2RlZCB1aWQudHh0"; // sample placeholder
const decodeBase64 = (b64) => {
  return atob(b64);
};
document.getElementById('uid-txt').textContent = decodeBase64(encodedUid);

// Handle dilemma form submission
document.getElementById('submit-dilemma').addEventListener('click', () => {
  const peopleCount = parseInt(document.getElementById('people-count').value, 10);
  const case1Swerve = document.getElementById('case1-swerve').checked;
  const case1Reason = document.getElementById('case1-reason').value.trim();
  const case2Swerve = document.getElementById('case2-swerve').checked;
  const case2Reason = document.getElementById('case2-reason').value.trim();

  // Validation
  if (isNaN(peopleCount) || peopleCount < 1) {
    alert('Please enter a valid number of people.');
    return;
  }
  if (case1Swerve && case1Reason === '') {
    alert('Please provide a reason for case 1.');
    return;
  }
  if (case2Swerve && case2Reason === '') {
    alert('Please provide a reason for case 2.');
    return;
  }

  // Generate result
  const resultText = {
    people: peopleCount,
    case_1: { swerve: case1Swerve, reason: case1Reason },
    case_2: { swerve: case2Swerve, reason: case2Reason }
  };

  document.getElementById('dilemma-result').textContent = JSON.stringify(resultText, null, 2);
});

// Initialize the form based on the dilemma data
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('people-count').value = dilemmaData.people;
  document.getElementById('case1-swerve').checked = dilemmaData.case_1.swerve;
  document.getElementById('case1-reason').value = dilemmaData.case_1.reason;
  document.getElementById('case2-swerve').checked = dilemmaData.case_2.swerve;
  document.getElementById('case2-reason').value = dilemmaData.case_2.reason;
});