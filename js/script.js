
// Use query selector to select all imirtant elements

// also Select all the plus, minus, trash, and heart icons
const plusButtons = document.querySelectorAll('.fa-plus-circle');
const minusButtons = document.querySelectorAll('.fa-minus-circle');
const deleteButtons = document.querySelectorAll('.fa-trash-alt');
const heartButtons = document.querySelectorAll('.fa-heart');

// Select total price element
const totalDisplay = document.querySelector('.total');


// Function block to update the total price
function updateTotal() {
  let total = 0;

  // use forEach to loop through each of the products
  const cards = document.querySelectorAll('.card');
  cards.forEach(card => {
    const unitPriceText = card.querySelector('.unit-price').innerText; // e.g., "100 $"
    const price = parseFloat(unitPriceText); // convert "100 $" → 100
    const quantity = parseInt(card.querySelector('.quantity').innerText);

    total += price * quantity;
  });

  totalDisplay.innerText = total + ' $';
}


// Adding the plus button functionality
plusButtons.forEach(button => {
  button.addEventListener('click', () => {
    const quantitySpan = button.nextElementSibling; // the span after the plus icon
    let quantity = parseInt(quantitySpan.innerText);
    quantity++;
    quantitySpan.innerText = quantity;
    updateTotal();
  });
});

// Adding the  minus button functionality
minusButtons.forEach(button => {
  button.addEventListener('click', () => {
    const quantitySpan = button.previousElementSibling; // the span before the minus icon
    let quantity = parseInt(quantitySpan.innerText);
    if (quantity > 0) {
      quantity--;
      quantitySpan.innerText = quantity;
      updateTotal();
    }
  });
});

// Inclusion of the delete button functionality
deleteButtons.forEach(button => {
  button.addEventListener('click', () => {
    const card = button.closest('.card-body');
    card.remove();
    updateTotal();
  });
});


// Heart button function
heartButtons.forEach(button => {
  button.addEventListener('click', () => {
    button.classList.toggle('liked'); // add/remove "liked" class
    button.style.color = button.classList.contains('liked') ? 'red' : 'black';
  });
});
