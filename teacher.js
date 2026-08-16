// Toggle attendance status when clicked
document.querySelectorAll('#studentAttendanceList .tag').forEach(btn => {
  btn.addEventListener('click', function() {
    if (this.classList.contains('present')) {
      this.classList.remove('present');
      this.classList.add('absent');
      this.textContent = 'Absent';
    } else {
      this.classList.remove('absent');
      this.classList.add('present');
      this.textContent = 'Present';
    }
  });
});

// Submit attendance
const submitAttendance = document.getElementById('submitAttendance');
if (submitAttendance) {
  submitAttendance.addEventListener('click', function() {
    alert('Attendance submitted successfully!');
  });
}

// Create assignment form
const assignmentForm = document.getElementById('assignmentForm');
if (assignmentForm) {
  assignmentForm.addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Assignment created successfully!');
    assignmentForm.reset();
  });
}

// Save marks
const submitMarks = document.getElementById('submitMarks');
if (submitMarks) {
  submitMarks.addEventListener('click', function() {
    alert('Marks saved successfully!');
  });
}