// ---------- LOAD PRODUCTS ON USER PAGE ----------
// ===== FILTER + DISPLAY PRODUCTS =====
let allProducts = JSON.parse(localStorage.getItem("products")) || [];

function displayProducts(products) {
  let productDiv = document.getElementById("product-list");
  productDiv.innerHTML = "";

  if (products.length === 0) {
    productDiv.innerHTML = "<p>No products available</p>";
    return;
  }

  products.forEach((product, index) => {
  productDiv.innerHTML += `
  <div class="product-card">
    <img src="${product.image}">
    <h3>${product.name}</h3>
    <p>₹${product.price}</p>
    <button onclick="addToCart(${product.id})">Add to Cart</button>
  </div>
  `;
  });
}

// Load all products by default
if (document.getElementById("product-list")) {
  displayProducts(allProducts);
}
updateCartCount();
// -------- CATEGORY FILTER --------
function filterCategory(category) {
  if (category === "all") {
    displayProducts(allProducts);
    return;
  }

  let filteredProducts = allProducts.filter(
    product => product.category === category
  );

  displayProducts(filteredProducts);
}
// ---------- ADD TO CART ----------
function addToCart(productId) {
    let products = JSON.parse(localStorage.getItem("products")) || [];
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let product = products.find(p => p.id === productId);
    if (!product) {
        alert("Product not found");
        return;
    }

    let existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
}

// ---------- SHOW CART ----------
if (document.getElementById("cart-items")) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let cartDiv = document.getElementById("cart-items");
  let totalDiv = document.getElementById("total-price");

  if (cart.length === 0) {
    cartDiv.innerHTML = "<p>Your cart is empty.</p>";
    totalDiv.innerText = "";
  } else {
    let total = 0;

   cart.forEach((item, index) => {
  let itemTotal = item.price * item.quantity;
  total += itemTotal;
  cartDiv.innerHTML += `
  <div class="cart-item">
    <img src="${item.image}" class="cart-img">

    <div>
      <strong>${item.name}</strong><br>
      Price: ₹${item.price}<br>

      Quantity:
      <input type="number" min="1" value="${item.quantity}"
        onchange="updateQuantity(${index}, this.value)">
      <br>

      Item Total: ₹${itemTotal}<br>

      <button onclick="removeItem(${index})">Remove</button>
    </div>
    <hr>
  </div>
`;
});

    totalDiv.innerText = "Total Price: ₹" + total;
  }
}

// ---------- REMOVE FROM CART ----------
function removeItem(index) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  location.reload();
}
function updateQuantity(index, newQty) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  cart[index].quantity = Number(newQty);

  localStorage.setItem("cart", JSON.stringify(cart));
  location.reload();
}

function clearCart() {
  localStorage.removeItem("cart");
  location.reload();
}
function goToCart() {
  window.location.href = "cart.html";
}
function updateCartCount() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let count = cart.reduce((sum, item) => sum + item.quantity, 0);

  let cartCountEl = document.getElementById("cart-count");
  if (cartCountEl) {
    cartCountEl.innerText = count;
  }
}

