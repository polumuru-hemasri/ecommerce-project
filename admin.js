// ---------- ADMIN LOGIN ----------
function login() {
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;
  if (username === "admin" && password === "admin123") {
    sessionStorage.setItem("adminLoggedIn", "true");
    window.location.href = "dashboard.html";
  } else {
    document.getElementById("error").innerText =
      "Invalid username or password";
  }
}
// ---------- ADD PRODUCT ----------
function addProduct() {
  let name = document.getElementById("productName").value;
  let price = document.getElementById("productPrice").value;
  let image = document.getElementById("productImage").value;
  let category = document.getElementById("category").value;
  if (name === "" || price === "" || image === "") {
    alert("Please fill all fields");
    return;
  }
  let products = JSON.parse(localStorage.getItem("products")) || [];
  products.push({
    id: Date.now(),
    name: name,
    price: Number(price),
    image: image,
    category: category 
  });
  localStorage.setItem("products", JSON.stringify(products));
  document.getElementById("msg").innerText = "Product added";
  document.getElementById("productName").value = "";
  document.getElementById("productPrice").value = "";
  document.getElementById("productImage").value = "";
  showProducts();
}
// ---------- SHOW PRODUCTS ----------
function showProducts() {
  let products = JSON.parse(localStorage.getItem("products")) || [];
  let div = document.getElementById("admin-products");
  if (!div) return;
  div.innerHTML = "";
  products.forEach((product, index) => {
    div.innerHTML += `
      <p>
        <img src="${product.image}" width="50">
${product.name} - ₹${product.price}
        <button onclick="editProduct(${index})">Edit</button>
        <button onclick="deleteProduct(${index})">Delete</button>
      </p>
    `;
  });
}
// ---------- DELETE PRODUCT ----------
function deleteProduct(index) {
  let products = JSON.parse(localStorage.getItem("products")) || [];
  products.splice(index, 1);
  localStorage.setItem("products", JSON.stringify(products));
  showProducts();
}
// ---------- EDIT PRODUCT ----------
function editProduct(index) {
  let products = JSON.parse(localStorage.getItem("products")) || [];
  let newName = prompt("Enter new product name", products[index].name);
  let newPrice = prompt("Enter new price", products[index].price);
  if (newName && newPrice) {
    products[index].name = newName;
    products[index].price = Number(newPrice);
    localStorage.setItem("products", JSON.stringify(products));
    showProducts();
  }
}
// Load products when dashboard opens
showProducts();
