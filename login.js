let selectedRole = 'student';

document.querySelectorAll('.role-btn').forEach(btn => {
  btn.addEventListener('click', function() {
    document.querySelectorAll('.role-btn').forEach(b => b.classList.remove('active'));
    this.classList.add('active');
    selectedRole = this.getAttribute('data-role');
  });
});

const loginForm = document.getElementById('loginForm');
loginForm.addEventListener('submit', function(e) {
  e.preventDefault();

  const username = document.getElementById('username').value;

  
  localStorage.setItem('loggedInUser', username);
  localStorage.setItem('userRole', selectedRole);

  
  if (selectedRole === 'student') {
    window.location.href = 'student-dashboard.html';
  } else if (selectedRole === 'teacher') {
    window.location.href = 'teacher-dashboard.html';
  } else if (selectedRole === 'admin') {
    window.location.href = 'admin-dashboard.html';
  }
});