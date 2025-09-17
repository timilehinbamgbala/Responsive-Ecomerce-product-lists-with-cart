const products = [
  { id: 1, name: "Baklava", price: 3500 , img: "assets/images/image-baklava-tablet.jpg" },
  { id: 2, name: "Brownie", price: 2500, img: "assets/images/image-brownie-tablet.jpg" },
  { id: 3, name: "Cake", price: 5000, img: "assets/images/image-cake-tablet.jpg" },
  { id: 4, name: "Creme Brulee", price: 4500, img: "assets/images/image-creme-brulee-tablet.jpg" },
  { id: 5, name: "Macaron", price: 3000, img: "assets/images/image-macaron-tablet.jpg" },
  { id: 6, name: "Meringue", price: 2000, img: "assets/images/image-meringue-tablet.jpg" },
  { id: 7, name: "Panna Cotta", price: 4000, img: "assets/images/image-panna-cotta-tablet.jpg" },
  { id: 8, name: "Tiramisu", price: 5500, img: "assets/images/image-tiramisu-tablet.jpg" },
  { id: 9, name: "Waffle", price: 3500, img: "assets/images/image-waffle-tablet.jpg" },
];

const productList = document.getElementById("product-list");
const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");

const checkoutBtn = document.getElementById("checkout-btn");
const checkoutModal = document.getElementById("checkout-modal");
const closeModal = document.getElementById("close-modal");
const orderSummary = document.getElementById("order-summary");
const orderTotal = document.getElementById("order-total");
const confirmBtn = document.getElementById("confirm-btn");

let cart = {};

// Render products
products.forEach(product => {
  const div = document.createElement("div");
  div.classList.add("product");
  div.innerHTML = `
    <img src="${product.img}" alt="${product.name}">
    <h3>${product.name}</h3>
    <p>₦${product.price}</p>
    <button onclick="addToCart(${product.id})">Add to Cart</button>
  `;
  productList.appendChild(div);
});


function addToCart(id) {
  if (cart[id]) {
    cart[id].qty++;
  } else {
    const product = products.find(p => p.id === id);
    cart[id] = { ...product, qty: 1 };
  }
  renderCart();
}


function renderCart() {
  cartItems.innerHTML = "";
  let total = 0;

  for (let id in cart) {
    const item = cart[id];
    total += item.price * item.qty;

    const li = document.createElement("li");
    li.classList.add("cart-item");
    li.innerHTML = `
      <span>${item.name} x ${item.qty}</span>
      <div>
        <button class="decrement" onclick="changeQty(${id}, -1)"><img class="decrement2" src="assets/images/icon-decrement-quantity.svg"></button>
        <button  class="increment" onclick="changeQty(${id}, 1)"><img  class="increment2" src="assets/images/icon-increment-quantity.svg"></button>
        <span>₦${(item.price * item.qty)}</span>
      </div>
    `;
    cartItems.appendChild(li);
  }

  cartTotal.textContent = `₦${total}` ;
  
}

function changeQty(id, delta) {
  cart[id].qty += delta;
  if (cart[id].qty <= 0) delete cart[id];
  renderCart();
}

// Checkout modal
checkoutBtn.addEventListener("click", () => {
  if (Object.keys(cart).length === 0) {
    alert("Your cart is empty!");
    return;
  }
  renderOrderSummary();
  checkoutModal.style.display = "flex";
});

closeModal.addEventListener("click", () => {
  checkoutModal.style.display = "none";
});

confirmBtn.addEventListener("click", () => {
  alert("Thanks for shopping.");
  cart = {};
  renderCart();
  checkoutModal.style.display = "none";
});

function renderOrderSummary() {
  orderSummary.innerHTML = "";
  let total = 0;
  for (let id in cart) {
    const item = cart[id];
    total += item.price * item.qty;
    const li = document.createElement("li");
    li.innerHTML = `<span>${item.name} x ${item.qty}</span><span>₦${(item.price * item.qty).toFixed(2)}</span>`;
    orderSummary.appendChild(li);
  }
  orderTotal.textContent = total.toFixed(2);
}

// Close modal when clicked outside its box
window.addEventListener("click", (e) => {
  if (e.target === checkoutModal) {
    checkoutModal.style.display = "none";
  }
});

