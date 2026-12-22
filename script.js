const track = document.getElementById('track');
document.querySelectorAll('.arrow').forEach(a =>
  a.addEventListener('click', () => track.scrollBy({ left: a.dataset.dir * 250, behavior: 'smooth' })));

let count = 0;
document.querySelectorAll('.add').forEach(btn => btn.addEventListener('click', () => {
  document.getElementById('count').textContent = ++count;
  btn.textContent = 'Added ✓';
  setTimeout(() => btn.textContent = 'Add to bag', 1200);
}));

// Demo only: there is no server, so nothing is actually sent.
const form = document.getElementById('form');
form.addEventListener('submit', e => {
  e.preventDefault();
  form.reset();
  document.getElementById('status').textContent = 'Thank you! This is a demo, so your message was not sent.';
});
