// Sidebar navigation (demo behavior)
document.querySelectorAll('.sidebar ul li').forEach(item => {
  item.addEventListener('click', function() {
    document.querySelectorAll('.sidebar ul li').forEach(li => li.classList.remove('active'));
    this.classList.add('active');
    alert('Navigating to: ' + this.textContent + ' (demo — full page coming soon)');
  });
});
// Generic "Edit" button alerts (demo only)

document.querySelectorAll('.panel .tag').forEach(btn => {
  if (btn.tagName === 'BUTTON') {
    btn.addEventListener('click', function() {
      alert('Edit form would open here (demo).');
    });
  }
});

// Add buttons
const addStudentBtn = document.getElementById('addStudentBtn');
if (addStudentBtn) {
  addStudentBtn.addEventListener('click', function() {
    alert('Add Student form would open here (demo).');
  });
}

const addTeacherBtn = document.getElementById('addTeacherBtn');
if (addTeacherBtn) {
  addTeacherBtn.addEventListener('click', function() {
    alert('Add Teacher form would open here (demo).');
  });
}

const addCourseBtn = document.getElementById('addCourseBtn');
if (addCourseBtn) {
  addCourseBtn.addEventListener('click', function() {
    alert('Add Course form would open here (demo).');
  });
}