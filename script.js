const products = [
  { id: 1, name: "PC Gamer Ryzen 7 RTX 4060", price: 26999, type: "pc", offer: true },
  { id: 2, name: "PC Oficina Ryzen 5", price: 14999, type: "pc" },
  { id: 3, name: "RTX 4060 8GB", price: 8999, type: "component", offer: true },
  { id: 4, name: "RX 7600 8GB", price: 7999, type: "component" }
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

const grid = document.getElementById("product-grid");
const cartCount = document.getElementById("cart-count");
const cartModal = document.getElementById("cart-modal");
const cartItems = document.getElementById("cart-items");

function renderProducts(list) {
  grid.innerHTML = "";
  list.forEach(p => {
    const div = document.createElement("div");
    div.className = "product-card";

    div.innerHTML = `
      <h4>${p.name}</h4>
      <p>$${p.price.toLocaleString()} MXN</p>
      <button class="btn-primary">Añadir al carrito</button>
    `;

    div.querySelector("button").onclick = () => addToCart(p.name);
    grid.appendChild(div);
  });
}

function addToCart(item) {
  cart.push(item);
  localStorage.setItem("cart", JSON.stringify(cart));
  cartCount.textContent = cart.length;
}

function toggleCart() {
  cartModal.style.display =
    cartModal.style.display === "block" ? "none" : "block";
  renderCart();
}

function renderCart() {
  cartItems.innerHTML = "";
  cart.forEach(i => {
    const li = document.createElement("li");
    li.textContent = i;
    cartItems.appendChild(li);
  });
}

function clearCart() {
  cart = [];
  localStorage.setItem("cart", JSON.stringify(cart));
  cartCount.textContent = 0;
  renderCart();
}

function filterProducts(type) {
  if (type === "all") renderProducts(products);
  else renderProducts(products.filter(p => p.type === type));
}

function addCustomPC() {
  const cpu = document.getElementById("cpu").value;
  const ram = document.getElementById("ram").value;
  const storage = document.getElementById("storage").value;

  if (!cpu || !ram || !storage) {
    alert("Completa todos los campos");
    return;
  }

  addToCart(`PC personalizada (${cpu}, ${ram}, ${storage})`);
}

function toggleTheme() {
  document.body.classList.toggle("dark");
}

renderProducts(products);
cartCount.textContent = cart.length;
