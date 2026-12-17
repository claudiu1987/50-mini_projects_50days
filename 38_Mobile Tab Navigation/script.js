const contents = document.querySelectorAll('.content');
const listItems = document.querySelectorAll('nav ul li');

listItems.forEach((item, idx) => {
  item.addEventListener('click', () => {
    removeContent();
    removeLinkActive();
    item.classList.add('active');
    contents[idx].classList.add('show');
  });
});

function removeLinkActive() {
  listItems.forEach((item) => item.classList.remove('active'));
}
function removeContent() {
  contents.forEach((content) => content.classList.remove('show'));
}
