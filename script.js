//KAZCEL SIAROT
//BSIT 3A

// This is the list of products in the store.
const products = [
  { name: "Apple",  price: 20 },
  { name: "Orange", price: 15 },
  { name: "Banana", price: 10 },
  { name: "Mango",  price: 25 },
];

// This stores the products added to the cart, and this variable keeps the total price.
const cart = [];
let total = 0;


// Get the places in HtML where we will show the products, cart, and the total.
const productListEl = document.getElementById("product-list");
const cartEl        = document.getElementById("cart");
const totalEl       = document.getElementById("total");

// This function creates one product card.
function createCard(product) {

  // Make a new box for the product.
  const card = document.createElement("div");

  // Give the box a design using the CSS class "card".
  card.className = "card";

  // Show the product name, price, and button.
  card.innerHTML = `
    <strong>${product.name}</strong>
    <p>Price: $${product.price}</p>
    <button>Add to cart</button>
  `;

  // Find the button inside the product card.
  const button = card.querySelector("button");

  // When the button is clicked, its add the product to the cart.
  button.addEventListener("click", () => {
    addToCart(product);
  });

  // Return the finished product card.
  return card;
}

// This function shows all products on the webpage.
function renderProducts() {
  // Remove old products first.
  productListEl.innerHTML = ""; // clear first

  // Repeat until all the products are shown.
  for (let i = 0; i < products.length; i++) {

    // Create a card for the current product.
    const card = createCard(products[i]);

    // Put the card on the webpage.
    productListEl.appendChild(card);
  }
}

// This function adds a product in the cart.
function addToCart(product) {

  // It saves the selected product in the cart.
  cart.push(product);

  // Update the cart on the screen.
  renderCart();
}

// This function shows the cart and the total price of the products.
function renderCart() {

  // Clear the old cart.
  cartEl.innerHTML = "";

  // Start the total from zero.
  total = 0;

 // Check if the cart has no items.
  if (cart.length === 0) {

    // Show a message if the cart is empty.
    cartEl.innerHTML = "<li>Your cart is empty.</li>";

    // Show zero as the total.
    totalEl.textContent = "Total: ₱0";

    // It stop here because there are no items.
    return;
  }

  // Go through every product in the cart.
  cart.forEach((item) => {

    // Make new list item.
    const li = document.createElement("li");

    // Show the product name and price.
    li.textContent = `${item.name} — ₱${item.price}`;

    // Add the product price to the cart list.
    cartEl.appendChild(li);

    // Add the product price to the total.
    total += item.price;
  });

  // Show the final total price.
  totalEl.textContent = `Total: ₱${total}`;
}

// Show all products when the page opens.
renderProducts();

// Show the cart when the page opens.
renderCart();