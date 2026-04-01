// ✅ EMAILJS INIT (YOUR REAL KEY ADDED)
emailjs.init("mIOgOSr1AjeDPmz8L");

// 🛒 PRODUCTS
const products = [

  // Fashion
  {id:101, name:"Premium T-Shirt", price:500, category:"fashion", image:"https://www.freeiconspng.com/uploads/blank-t-shirt-png-16.jpg"},
  {id:102, name:"Sneaker Shoes", price:1500, category:"fashion", image:"https://www.pngall.com/wp-content/uploads/5/Men-Shoes-PNG-Image-File.png"},
  {id:103, name:"Luxury Watch", price:2000, category:"fashion", image:"https://i.postimg.cc/66k6BKX7/1805QM04-1.jpg"},
  {id:104, name:"Silk Saree", price:1499, category:"fashion", image:"https://i.postimg.cc/jqGQHDzF/IMG-20260325-WA0001.jpg"},

  // Electronics
  {id:107, name:"Smart Watch Pro", price:3500, category:"electronics", image:"https://rukminim2.flixcart.com/image/480/640/xif0q/smartwatch/y/q/h/-original-imah2gmfunhhascz.jpeg?q=90"},
  {id:108, name:"Gaming Mouse", price:1200, category:"electronics", image:"https://static0.xdaimages.com/wordpress/wp-content/uploads/wm/2024/03/gravastar-mercury-m1-pro-body.jpg?w=1600&h=900&fit=crop"},

  // Accessories
  {id:32, name:"Sunglasses", price:500, category:"accessories", image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTIL9nsGUTIBjBIR_CqycsxlwP0fBtq8jPsxw&s"},
  {id:33, name:"Backpack", price:1000, category:"accessories", image:"https://image.made-in-china.com/202f0j00bgvqsiYhCfrm/Custom-Logo-Smart-Backbag-for-Men-Large-Waterproof-Travel-Business-USB-Male-Bulk-School-Bagpack-Laptop-Back-Bag-Pack-Backpack.webp"},
  {id:34, name:"Wallet", price:700, category:"accessories", image:"https://m.media-amazon.com/images/I/81WIcyHQ7oL._AC_UY1100_.jpg"},
  {id:35, name:"Belt", price:400, category:"accessories", image:"https://teakwoodleathers.com/cdn/shop/files/T_BT_NY01_BL_1080x.jpg?v=1750933336"},
  {id:36, name:"Cap", price:300, category:"accessories", image:"https://m.media-amazon.com/images/I/611u5FWVgNL._AC_UY1100_.jpg"},
  {id:37, name:"Perfume", price:1500, category:"accessories", image:"https://m.media-amazon.com/images/I/71Rt86TIqhL._AC_UF1000,1000_QL80_.jpg"},
  {id:38, name:"Bracelet", price:500, category:"accessories", image:"https://prabhubhakti.com/cdn/shop/products/shiva-silver-kada_700x.jpg?v=1659173546"},
  {id:39, name:"Necklace", price:900, category:"accessories", image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQEVh0p_r4YpEDGJ90ALK3DsUBv0B0tjwx2Nw&s"},
  {id:40, name:"Handbag", price:1300, category:"accessories", image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSUtGmypCAJVOmKLI_bZP0q4lk61FyLaW0diw&s"}

];

// 🧠 CART
let cart = [];

// 📦 SHOW PRODUCTS
function showStore(){
  document.getElementById("products").innerHTML = products.map(p => `
    <div class="product">
      <img src="${p.image}">
      <h4>${p.name}</h4>
      <p>₹${p.price}</p>
      <button onclick="addToCart(${p.id})">Add to Cart</button>
    </div>
  `).join('');
}

// ➕ ADD TO CART
function addToCart(id){
  const product = products.find(p => p.id === id);
  if(product){
    cart.push(product);
    updateUI();
  }
}

// 🔄 UPDATE UI
function updateUI(){
  document.getElementById("cartCount").innerText = cart.length;

  let total = 0;

  document.getElementById("cartItemsList").innerHTML = cart.map(item => {
    total += item.price;
    return `
      <div style="display:flex;align-items:center;margin-bottom:8px;">
        <img src="${item.image}" style="width:40px;height:40px;border-radius:5px;margin-right:8px;">
        <div>
          <div>${item.name}</div>
          <small>₹${item.price}</small>
        </div>
      </div>
    `;
  }).join('');

  document.getElementById("totalBill").innerText = "Total: ₹" + total;
}

// 🛒 OPEN CART
function openCart(){
  document.getElementById("cartSidebar").classList.add("open");
}

// 💳 SELECT PAYMENT
function selectPay(id){
  document.querySelectorAll('.pay-card').forEach(c => c.classList.remove('active'));
  document.getElementById(id).classList.add('active');

  const method = document.querySelector(`#${id} input`).value;

  document.getElementById("upiBox").style.display = method === "UPI" ? "block" : "none";
}

// 🧾 PLACE ORDER
function placeOrder(){

  if(cart.length === 0){
    alert("Cart empty!");
    return;
  }

  const method = document.querySelector('input[name="payOption"]:checked').value;

  // UPI VALIDATION
  if(method === "UPI"){
    let upi = document.getElementById("upiInput").value.trim();

    if(!upi.includes("@")){
      document.getElementById("upiError").style.display = "block";
      return;
    } else {
      document.getElementById("upiError").style.display = "none";
    }
  }

  let total = cart.reduce((sum, item) => sum + item.price, 0);

  let itemsText = cart.map(i => `${i.name} - ₹${i.price}`).join("\n");

  // 📩 SEND EMAIL
  emailjs.send("service_xxx", "template_xxx", {
    to_email: "dattajoldapke07@gmail.com",
    message: `New Order:\n${itemsText}\nTotal: ₹${total}\nPayment: ${method}`
  });

  // 🧾 BILL UI
  let itemsHTML = cart.map(item => `
    <tr>
      <td>${item.name}</td>
      <td>₹${item.price}</td>
    </tr>
  `).join('');

  document.getElementById("invContent").innerHTML = `
    <h3>🧾 Invoice</h3>
    <table border="1" width="100%" style="border-collapse:collapse;text-align:center;">
      <tr><th>Product</th><th>Price</th></tr>
      ${itemsHTML}
    </table>
    <br>
    <b>Total: ₹${total}</b><br>
    <b>Payment: ${method}</b><br>
    <b>Status: Paid ✅</b>
  `;

  document.getElementById("receiptModal").style.display = "flex";

  cart = [];
  updateUI();
}

// 🚀 INIT
showStore();
