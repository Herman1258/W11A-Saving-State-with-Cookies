const options = [
  { name: 'Pizza', description: 'Cheesy, saucy and baked until golden.', image_url: 'images/pizza.svg' },
  { name: 'Sushi', description: 'Fresh fish and rice rolled with seaweed.', image_url: 'images/sushi.svg' },
  { name: 'Tacos', description: 'Crunchy shells packed with tasty fillings.', image_url: 'images/taco.svg' }
];

const cardsDiv = document.querySelector('#cards');
const status = document.querySelector('#status');

options.forEach((option, index) => {
  cardsDiv.insertAdjacentHTML('beforeend', `
    <div class="card">
      <img src="${option.image_url}" alt="${option.name}">
      <h2>${option.name}</h2>
      <p>${option.description}</p>
      <button data-index="${index}">Select</button>
    </div>
  `);
});

cardsDiv.addEventListener('click', (event) => {
  if (event.target.tagName !== 'BUTTON') return;
  const chosen = options[event.target.dataset.index];

  // BONUS: the cookie holds an array of objects
  const selection = getCookie('selection') || [];
  if (selection.some((item) => item.name === chosen.name)) {
    status.innerText = `${chosen.name} is already in your selection.`;
    return;
  }
  selection.push(chosen);
  setCookie('selection', selection);
  status.innerText = `${chosen.name} added! You have ${selection.length} selected.`;
});
