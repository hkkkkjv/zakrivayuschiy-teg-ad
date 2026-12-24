const saveButton = document.querySelector('.save-button');
const dialog = document.querySelector('.dialog');

// Chrome блокирует внешние SVG-спрайты при открытии страницы через file://.
if (location.protocol === 'file:') {
  document.querySelectorAll('use[href="./svg/icons.svg#floppy"]').forEach((icon) => {
    icon.parentElement.classList.add('floppy-fallback');
    icon.remove();
  });
}

saveButton.addEventListener('click', () => dialog.showModal());
