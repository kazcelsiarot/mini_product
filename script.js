//KAZCEL SIAROT
//BSIT 3A

const products = [
  { name: "Apple",  price: 20 },
  { name: "Orange", price: 15 },
  { name: "Banana", price: 10 },
  { name: "Mango",  price: 25 },
];

// The cart changes over time, so total uses `let`.
const cart = [];
let total = 0;


/* -------------------------------------------------------------------------
   2) Get the empty containers from the page (done for you).
   ------------------------------------------------------------------------- */
const productListEl = document.getElementById("product-list");
const cartEl        = document.getElementById("cart");
const totalEl       = document.getElementById("total");


function createCard(product) {
  const card = document.createElement("div");
  card.className = "card";

  // Use a template literal to display product details
  card.innerHTML = `
    <strong>${product.name}</strong>
    <p>Price: $${product.price}</p>
    <button>Add to cart</button>
  `;

  // Find the button and attach the click event
  const button = card.querySelector("button");
  button.addEventListener("click", () => {
    addToCart(product);
  });

  return card;
}


function renderProducts() {
  productListEl.innerHTML = ""; // clear first

  // Loop through all products
  for (let i = 0; i < products.length; i++) {
    const card = createCard(products[i]);
    productListEl.appendChild(card);
  }
}


function addToCart(product) {
  // Add the product to the cart array
  cart.push(product);

  // Refresh the cart display
  renderCart();
}


function renderCart() {
  cartEl.innerHTML = "";
  total = 0;

  // Check if the cart is empty
  if (cart.length === 0) {
    cartEl.innerHTML = "<li>Your cart is empty.</li>";
    totalEl.textContent = "Total: ₱0";
    return;
  }

  // Loop through each item in the cart
  cart.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = `${item.name} — ₱${item.price}`;
    cartEl.appendChild(li);

    total += item.price;
  });

  // Display the total
  totalEl.textContent = `Total: ₱${total}`;
}

renderProducts();
renderCart();