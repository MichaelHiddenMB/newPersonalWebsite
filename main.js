const contactButton = document.querySelector('.mc-button.full.contact')



function openHotbar() {
    document.querySelector('.hotbar').style.display = "flex";
    document.querySelectorAll('.item').forEach((item) => {
    item.style.display = 'flex';
  });
}

contactButton.addEventListener('click', openHotbar);