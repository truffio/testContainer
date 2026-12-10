const message = document.getElementById('message');
const button = document.getElementById('reverse');

button.addEventListener('click', () => {
  message.textContent = [...message.textContent].reverse().join('');
});
