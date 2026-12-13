const sidebar = document.querySelector('.sidebar');
const ham = document.querySelector('.ham');
const cross = document.querySelector('.cross');

function setMenu(open) {
  sidebar.classList.toggle('closed', !open);
  document.body.classList.toggle('menu-open', open);
  ham.style.display = open ? 'none' : 'block';
  cross.style.display = open ? 'block' : 'none';
}

ham.addEventListener('click', () => setMenu(true));
cross.addEventListener('click', () => setMenu(false));

document.querySelectorAll('.sidebar a').forEach(link => {
  link.addEventListener('click', () => {
    if (window.innerWidth <= 480) setMenu(false);
  });
});

setMenu(window.innerWidth > 480);