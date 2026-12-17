const cardsDiv = document.querySelector('#cards');
const message = document.querySelector('#message');

function render() {
  const selection = getCookie('selection');
  cardsDiv.innerHTML = '';

  if (!selection || selection.length === 0) {
    message.innerText = 'You have not made a selection yet. Please go to the home page and pick something!';
    return;
  }

  message.innerText = '';
  selection.forEach((item, index) => {
    cardsDiv.insertAdjacentHTML('beforeend', `
      <div class="card">
        <img src="${item.image_url}" alt="${item.name}">
        <h2>${item.name}</h2>
        <p>${item.description}</p>
        <button class="delete" data-index="${index}">Delete</button>
      </div>
    `);
  });
}

cardsDiv.addEventListener('click', (event) => {
  if (!event.target.classList.contains('delete')) return;
  const selection = getCookie('selection') || [];
  selection.splice(event.target.dataset.index, 1); // remove that item
  setCookie('selection', selection);
  render();
});

render();
