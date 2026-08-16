
// Sidebar navigation (demo behavior)
const welcomeUser = document.getElementById('welcomeUser');
const storedUser = localStorage.getItem('loggedInUser');

if (welcomeUser && storedUser) {
  welcomeUser.textContent = 'Welcome, ' + storedUser;
}