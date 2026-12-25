//darkmode
if (localStorage.getItem('theme') === 'dark') document.body.classList.add('dark');

document.getElementById('themeBtn').addEventListener('click', () => {
  const dark = document.body.classList.toggle('dark');
  localStorage.setItem('theme', dark ? 'dark' : 'light');
});

//greeting
const hour = new Date().getHours();
let greeting;

if (hour < 12) {
  greeting = 'Good Morning! ⛅';
} else if (hour >= 12 && hour <= 18) {
  greeting = 'Good Afternoon! ☀️';
} else {
  greeting = 'Good Evening! 🌙';
}

document.getElementById('greeting').textContent = greeting;