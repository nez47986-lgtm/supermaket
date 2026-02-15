const loginBtn = document.getElementById("loginBtn");
const addProductBtn = document.getElementById("addProductBtn");

let products = JSON.parse(localStorage.getItem("products")) || [];
let cart = [];
let total = 0;

/* ================= LOGIN ================= */

loginBtn.addEventListener("click", function () {
  const user = document.getElementById("username").value.trim();
  const pass = document.getElementById("password").value.trim();

  if (user === "admin" && pass === "1234") {
    switchPage("adminPage");
    renderProductList();
  } 
  else if (user === "cashier" && pass === "1234") {
    switchPage("cashierPage");
    renderShopProducts();
  } 
  else {
    alert("Username หรือ Password ไม่ถูกต้อง");
  }
});

function switchPage(pageId) {
  document.querySelectorAll(".page").forEach(p => {
    p.classList.remove("active");
  });
  document.getElementById(pageId).classList.add("active");
}

function logout() {
  location.reload();
}

/* ================= ADMIN ================= */

addProductBtn.addEventListener("click", function () {
  const name = document.getElementById("productName").value;
  const price = parseFloat(document.getElementById("productPrice").value);

  if (!name || !price) {
    alert("กรอกข้อมูลให้ครบ");
    return;
  }

  products.push({ name, price });
  localStorage.setItem("products", JSON.stringify(products));

  document.getElementById("productName").value = "";
  document.getElementById("productPrice").value = "";

  renderProductList();
});

function renderProductList() {
  const list = document.getElementById("productList");
  list.innerHTML = "";

  products.forEach(p => {
    list.innerHTML += `<li>${p.name} - ${p.price} บาท</li>`;
  });
}

/* ================= CASHIER ================= */

function renderShopProducts() {
  const container = document.getElementById("shopProducts");
  container.innerHTML = "";

  products.forEach((p, index) => {
    container.innerHTML += `
      <div class="product-card" onclick="addToCart(${index})">
        <h4>${p.name}</h4>
        <p>${p.price} บาท</p>
      </div>
    `;
  });
}

function addToCart(index) {
  const product = products[index];
  cart.push(product);
  total += product.price;
  renderCart();
}

function renderCart() {
  const table = document.getElementById("cart");
  table.innerHTML = "";

  cart.forEach((item, index) => {
    table.innerHTML += `
      <tr>
        <td>${item.name}</td>
        <td>${item.price}</td>
        <td><button onclick="removeFromCart(${index})">❌</button></td>
      </tr>
    `;
  });

  document.getElementById("total").innerText = total;
}

function removeFromCart(index) {
  total -= cart[index].price;
  cart.splice(index, 1);
  renderCart();
}
function quickMoney(amount) {
  document.getElementById("receiveMoney").value = amount;
}

function processPayment() {
  const method = document.getElementById("paymentMethod").value;

  if (cart.length === 0) {
    alert("ไม่มีสินค้าในตะกร้า");
    return;
  }

  if (method === "cash") {
    const receive = parseFloat(document.getElementById("receiveMoney").value);

    if (!receive || receive < total) {
      alert("เงินไม่พอ");
      return;
    }

    const change = receive - total;
    generateReceipt(method, receive, change);
  } else {
    generateReceipt(method, total, 0);
  }

  // รีเซ็ตระบบ
  cart = [];
  total = 0;
  document.getElementById("receiveMoney").value = "";
  renderCart();
}

function generateReceipt(method, receive, change) {
  let methodText = "";

  if (method === "cash") methodText = "เงินสด";
  if (method === "qr") methodText = "QR Code";
  if (method === "transfer") methodText = "โอนเงิน";

  let itemsHTML = "";
  cart.forEach(item => {
    itemsHTML += `<p>${item.name} - ${item.price} บาท</p>`;
  });

  document.getElementById("receipt").innerHTML = `
    <h3>🧾 ใบเสร็จ</h3>
    ${itemsHTML}
    <hr>
    <p>รวมทั้งหมด: ${total} บาท</p>
    <p>วิธีชำระเงิน: ${methodText}</p>
    <p>รับเงิน: ${receive} บาท</p>
    <p>เงินทอน: ${change} บาท</p>
    <p>ขอบคุณที่ใช้บริการ 🙏</p>
  `;
}
