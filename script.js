// Edit this list to customise your canteen menu. Prices are in Sri Lankan Rupees.
const menu = [
  {id:1,name:"Chicken Rice",category:"Meals",price:450,emoji:"🍛",image:"images/chicken-rice.jpg",desc:"A filling rice meal with chicken and vegetables."},
  {id:2,name:"Vegetable Fried Rice",category:"Meals",price:350,emoji:"🍚",image:"images/vegetable-fried-rice.jpg",desc:"Wok-fried rice with fresh vegetables."},
  {id:3,name:"Egg Kottu",category:"Meals",price:400,emoji:"🥘",image:"images/egg-kottu.jpg",desc:"Chopped roti tossed with egg and vegetables."},
  {id:4,name:"Chicken Sandwich",category:"Short Eats",price:250,emoji:"🥪",image:"images/chicken-sandwich.jpg",desc:"Fresh sandwich with a tasty chicken filling."},
  {id:5,name:"Fish Roll",category:"Short Eats",price:100,emoji:"🥟",image:"images/fish-roll.jpg",desc:"Crispy golden roll with a savoury filling."},
  {id:6,name:"Vegetable Roti",category:"Short Eats",price:100,emoji:"🫓",image:"images/vegetable-roti.jpg",desc:"Sri Lankan-style roti with vegetable filling."},
  {id:7,name:"Iced Coffee",category:"Drinks",price:180,emoji:"🧋",image:"images/iced-coffee.jpg",desc:"Chilled coffee for a refreshing break."},
  {id:8,name:"Fresh Orange Juice",category:"Drinks",price:200,emoji:"🍹",image:"images/orange-juice.jpg",desc:"A refreshing fruity drink."},
  {id:9,name:"Water Bottle",category:"Drinks",price:100,emoji:"💧",image:"images/water-bottle.jpg",desc:"Cold drinking water."}
];
let cart = {};
let activeCategory = "All";
const money = n => "Rs. " + n.toLocaleString("en-LK");

function renderMenu(){
  const search = document.getElementById("searchInput").value.toLowerCase();
  const items = menu.filter(x => (activeCategory==="All" || x.category===activeCategory) && x.name.toLowerCase().includes(search));
  document.getElementById("menuGrid").innerHTML = items.length ? items.map(x=>`
    <article class="food-card"><div class="food-image"><img src="${x.image}" alt="${x.name}" loading="lazy"><small>${x.category}</small></div>
    <div class="food-info"><h3>${x.name}</h3><p>${x.desc}</p><div class="food-bottom"><span class="price">${money(x.price)}</span><button class="add-btn" onclick="addToCart(${x.id})">+ Add</button></div></div></article>`).join("") : '<p>No menu items found.</p>';
}
function addToCart(id){cart[id]=(cart[id]||0)+1;renderCart();openCart();}
function changeQty(id,delta){cart[id]=(cart[id]||0)+delta;if(cart[id]<=0)delete cart[id];renderCart();}
function cartTotal(){return Object.entries(cart).reduce((sum,[id,q])=>sum+menu.find(x=>x.id===+id).price*q,0);}
function renderCart(){
  const entries=Object.entries(cart);
  document.getElementById("cartCount").textContent=entries.reduce((s,[,q])=>s+q,0);
  document.getElementById("cartTotal").textContent=money(cartTotal());
  document.getElementById("checkoutTotal").textContent=money(cartTotal());
  document.getElementById("checkoutBtn").disabled=!entries.length;
  document.getElementById("cartItems").innerHTML=entries.length?entries.map(([id,q])=>{const x=menu.find(m=>m.id===+id);return `<div class="cart-row"><span class="cart-emoji">${x.emoji}</span><div><b>${x.name}</b><small>${money(x.price)} each</small></div><div class="qty"><button onclick="changeQty(${id},-1)">−</button><b>${q}</b><button onclick="changeQty(${id},1)">+</button></div></div>`}).join(""):'<p class="empty">Your cart is empty. Add something tasty!</p>';
}
function openCart(){document.getElementById("cartPanel").classList.add("open");document.getElementById("overlay").classList.add("show");}
function closeCart(){document.getElementById("cartPanel").classList.remove("open");document.getElementById("overlay").classList.remove("show");}
document.getElementById("cartToggle").onclick=openCart;
document.getElementById("closeCart").onclick=closeCart;
document.getElementById("overlay").onclick=closeCart;
document.getElementById("searchInput").addEventListener("input",renderMenu);
document.querySelectorAll(".filter").forEach(btn=>btn.addEventListener("click",()=>{document.querySelector(".filter.active").classList.remove("active");btn.classList.add("active");activeCategory=btn.dataset.category;renderMenu();}));
document.getElementById("checkoutBtn").onclick=()=>{if(!Object.keys(cart).length)return;closeCart();document.getElementById("checkoutModal").classList.add("show");document.getElementById("successBox").hidden=true;document.getElementById("checkoutForm").hidden=false;};
document.getElementById("closeCheckout").onclick=()=>document.getElementById("checkoutModal").classList.remove("show");
document.getElementById("checkoutModal").addEventListener("click",e=>{if(e.target.id==="checkoutModal")e.currentTarget.classList.remove("show");});
document.getElementById("checkoutForm").addEventListener("submit",e=>{
  e.preventDefault();
  const data=new FormData(e.currentTarget);
  const orderNo="CC"+Date.now().toString().slice(-6);
  const lines=Object.entries(cart).map(([id,q])=>{const x=menu.find(m=>m.id===+id);return `${x.name} × ${q}`;}).join("<br>");
  const success=document.getElementById("successBox");
  success.innerHTML=`<strong>Order confirmed!</strong><br>Order number: <b>${orderNo}</b><br>Thank you, ${escapeHtml(data.get("customer"))}!<br><br>${lines}<br><br><b>Total: ${money(cartTotal())}</b><br>Pickup: ${escapeHtml(data.get("pickup"))}<br><br>Please show your order number at the canteen counter. Payment is made at collection.`;
  success.hidden=false;e.currentTarget.hidden=true;cart={};renderCart();
});
function escapeHtml(value){return String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
renderMenu();renderCart();
