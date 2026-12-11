const contactButton = document.querySelector('.mc-button.full.contact')
const closeButton = document.querySelector('[data-name="Close"]')


function openHotbar() {
  document.querySelector('.hotbar').style.display = "flex";
  document.querySelectorAll('.item').forEach((item) => {
    item.style.display = 'flex';
  });
}

function closeHotbar() {
  document.querySelector('.hotbar').style.display = "none";
  document.querySelectorAll('.item').forEach((item) => {
    item.style.display = 'none';
  });
}

contactButton.addEventListener('click', openHotbar);
closeButton.addEventListener('click', closeHotbar);