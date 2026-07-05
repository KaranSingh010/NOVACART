/* ==========================================
   NOVACART
   APP.JS - PART 1
   CLEAN VERSION (NO DUPLICATES)
==========================================*/

/* ===========================
   PRODUCTS
===========================*/

const products = [

{
id:1,
name:"Nova X Smartphone",
category:"mobile",
price:34999,
oldPrice:39999,
rating:4.8,
badge:"🔥 HOT",
image:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=700",
description:"Premium AMOLED Smartphone with Snapdragon Processor."
},

{
id:2,
name:"AirBeat Headphones",
category:"audio",
price:2999,
oldPrice:4999,
rating:4.7,
badge:"NEW",
image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700",
description:"Wireless ANC Headphones with Deep Bass."
},

{
id:3,
name:"Gaming Laptop",
category:"electronics",
price:89999,
oldPrice:99999,
rating:4.9,
badge:"BEST",
image:"https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=700",
description:"RTX Graphics, 165Hz Display & Ultra Fast SSD."
},

{
id:4,
name:"Smart Watch",
category:"electronics",
price:4999,
oldPrice:6999,
rating:4.6,
badge:"HOT",
image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700",
description:"Fitness Tracking Smart Watch."
},

{
id:5,
name:"Gaming Controller",
category:"gaming",
price:2499,
oldPrice:3299,
rating:4.5,
badge:"NEW",
image:"https://images.unsplash.com/photo-1592840062661-a5a7f78e2056?w=700",
description:"Ergonomic wireless gaming controller with responsive triggers."
},

{
id:6,
name:"Running Shoes",
category:"fashion",
price:3499,
oldPrice:4999,
rating:4.4,
badge:"TRENDING",
image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700",
description:"Comfortable lightweight running shoes."
},

{
id:7,
name:"Bluetooth Speaker",
category:"audio",
price:1999,
oldPrice:2599,
rating:4.6,
badge:"SALE",
image:"https://images.unsplash.com/photo-1589003077984-894e133dabab?w=700",
description:"Portable speaker with rich bass."
},

{
id:8,
name:"Mechanical Keyboard",
category:"gaming",
price:4499,
oldPrice:5999,
rating:4.8,
badge:"RGB",
image:"https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=700",
description:"RGB Mechanical Keyboard for Gaming."
},

{
id:9,
name:"Wireless Mouse",
category:"electronics",
price:1499,
oldPrice:1999,
rating:4.5,
badge:"HOT",
image:"https://images.unsplash.com/photo-1527814050087-3793815479db?w=700",
description:"Silent ergonomic wireless mouse."
},

{
id:10,
name:"Fitness Band",
category:"fitness",
price:2999,
oldPrice:3999,
rating:4.5,
badge:"FIT",
image:"https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=700",
description:"Track heart rate, sleep and workouts."
}

];

/* ===========================
   STATE
===========================*/

let filteredProducts = [...products];

let cart =
JSON.parse(localStorage.getItem("cart")) || [];

let wishlist =
JSON.parse(localStorage.getItem("wishlist")) || [];

/* ===========================
   DOM
===========================*/

const productContainer =
document.getElementById("productContainer");

const cartCount =
document.getElementById("cartCount");

const wishCount =
document.getElementById("wishCount");

const toast =
document.getElementById("toast");

const searchInput =
document.getElementById("searchInput");

/* ===========================
   SAVE
===========================*/

function saveData(){

localStorage.setItem(
"cart",
JSON.stringify(cart)
);

localStorage.setItem(
"wishlist",
JSON.stringify(wishlist)
);

updateCounters();

}

/* ===========================
   COUNTERS
===========================*/

function updateCounters(){

cartCount.textContent = cart.length;

wishCount.textContent = wishlist.length;

}

/* ===========================
   PRICE FORMAT
===========================*/

function formatPrice(price){

return "₹" + price.toLocaleString("en-IN");

}

/* ===========================
   TOAST
===========================*/

function showToast(message){

toast.textContent = message;

toast.classList.add("show");

setTimeout(()=>{

toast.classList.remove("show");

},2500);

}

/* ===========================
   LOADER
===========================*/

window.addEventListener("load",()=>{

setTimeout(()=>{

document.getElementById("loader").style.display="none";

},1000);

updateCounters();

});


/* ==========================================
   APP.JS - PART 3
   RENDER PRODUCTS • CART • WISHLIST
==========================================*/

/* ===========================
   RENDER PRODUCTS
===========================*/

function renderProducts(data){

productContainer.innerHTML="";

if(data.length===0){

productContainer.innerHTML=`

<h2 style="
text-align:center;
grid-column:1/-1;
padding:80px;
">

😔 No Products Found

</h2>

`;

return;

}

data.forEach(product=>{

productContainer.innerHTML+=`

<div class="productCard fadeIn">

<div class="productBadge">

${product.badge}

</div>

<button
class="productWish"
onclick="toggleWishlist(${product.id})">

❤️

</button>

<img

src="${product.image}"

alt="${product.name}"

class="productImage"

loading="lazy"

>

<div class="productContent">

<p class="productCategory">

${product.category.toUpperCase()}

</p>

<h2 class="productTitle">

${product.name}

</h2>

<p class="productDesc">

${product.description}

</p>

<div class="productRating">

⭐ ${product.rating}

</div>

<div class="priceBox">

<div>

<div class="newPrice">

${formatPrice(product.price)}

</div>

<div class="oldPrice">

${formatPrice(product.oldPrice)}

</div>

</div>

</div>

<div class="productButtons">

<button

onclick="addToCart(${product.id})">

🛒 Add Cart

</button>

<button

onclick="openProduct(${product.id})">

👁 View

</button>

</div>

</div>

</div>

`;

});

}

/* ===========================
   ADD TO CART
===========================*/

function addToCart(id){

const product=

products.find(

item=>item.id===id

);

const existing=

cart.find(

item=>item.id===id

);

if(existing){

existing.qty++;

}else{

cart.push({

...product,

qty:1

});

}

saveData();

showToast(

"🛒 Added To Cart"

);

}

/* ===========================
   WISHLIST
===========================*/

function toggleWishlist(id){

const index=

wishlist.findIndex(

item=>item.id===id

);

if(index===-1){

wishlist.push(

products.find(

item=>item.id===id

)

);

showToast(

"❤️ Added To Wishlist"

);

}

else{

wishlist.splice(index,1);

showToast(

"💔 Removed From Wishlist"

);

}

saveData();

}

/* ===========================
   FIRST RENDER
===========================*/

renderProducts(filteredProducts);


/* ==========================================
   APP.JS - PART 4
   SEARCH • FILTER • DARK MODE
==========================================*/

/* ===========================
   SEARCH
===========================*/

const searchBtn =
document.getElementById("searchBtn");

searchBtn.addEventListener("click",searchProducts);

searchInput.addEventListener("keyup",(e)=>{

if(e.key==="Enter"){

searchProducts();

}

});

function searchProducts(){

const keyword=

searchInput.value

.toLowerCase()

.trim();

filteredProducts=

products.filter(product=>{

return(

product.name

.toLowerCase()

.includes(keyword)

||

product.category

.toLowerCase()

.includes(keyword)

||

product.description

.toLowerCase()

.includes(keyword)

);

});

renderProducts(filteredProducts);

showToast(

`🔍 ${filteredProducts.length} Products Found`

);

}

/* ===========================
   CATEGORY FILTER
===========================*/

const categoryFilter=

document.getElementById("categoryFilter");

categoryFilter.onchange=()=>{

const value=

categoryFilter.value;

if(value==="all"){

filteredProducts=[...products];

}

else{

filteredProducts=

products.filter(product=>

product.category===value

);

}

renderProducts(filteredProducts);

};

/* ===========================
   PRICE FILTER
===========================*/

const priceFilter=

document.getElementById("priceFilter");

priceFilter.onchange=()=>{

const value=

priceFilter.value;

if(value==="low"){

filteredProducts.sort(

(a,b)=>a.price-b.price

);

}

else if(value==="high"){

filteredProducts.sort(

(a,b)=>b.price-a.price

);

}

renderProducts(filteredProducts);

};

/* ===========================
   RATING FILTER
===========================*/

const ratingFilter=

document.getElementById("ratingFilter");

ratingFilter.onchange=()=>{

const value=

Number(ratingFilter.value);

if(ratingFilter.value==="all"){

filteredProducts=[...products];

}

else{

filteredProducts=

products.filter(product=>

product.rating>=value

);

}

renderProducts(filteredProducts);

};

/* ===========================
   CLEAR FILTERS
===========================*/

document

.getElementById("clearFilters")

.onclick=()=>{

searchInput.value="";

categoryFilter.value="all";

priceFilter.value="all";

ratingFilter.value="all";

filteredProducts=[...products];

renderProducts(filteredProducts);

showToast(

"🧹 Filters Cleared"

);

};

/* ===========================
   DARK MODE
===========================*/

const themeBtn=

document.getElementById("themeBtn");

if(

localStorage.getItem("theme")==="dark"

){

document.body.classList.add("dark");

themeBtn.textContent="☀️";

}

themeBtn.onclick=()=>{

document.body.classList.toggle("dark");

if(

document.body.classList.contains("dark")

){

localStorage.setItem(

"theme",

"dark"

);

themeBtn.textContent="☀️";

}

else{

localStorage.setItem(

"theme",

"light"

);

themeBtn.textContent="🌙";

}

};


/* ==========================================
   APP.JS - PART 5
   CART DRAWER • WISHLIST • PRODUCT MODAL
==========================================*/

/* ===========================
   DOM
===========================*/

const cartDrawer =
document.getElementById("cartDrawer");

const wishlistDrawer =
document.getElementById("wishlistDrawer");

const cartItems =
document.getElementById("cartItems");

const wishlistItems =
document.getElementById("wishlistItems");

const cartTotal =
document.getElementById("cartTotal");

const productModal =
document.getElementById("productModal");

const modalBody =
document.getElementById("modalBody");

/* ===========================
   OPEN / CLOSE DRAWERS
===========================*/

document.getElementById("cartBtn").onclick=()=>{

renderCart();

cartDrawer.classList.add("active");

};

document.getElementById("wishlistBtn").onclick=()=>{

renderWishlist();

wishlistDrawer.classList.add("active");

};

document.querySelectorAll(".closeDrawer").forEach(btn=>{

btn.onclick=()=>{

cartDrawer.classList.remove("active");

wishlistDrawer.classList.remove("active");

};

});

/* ===========================
   RENDER CART
===========================*/

function renderCart(){

cartItems.innerHTML="";

let total=0;

if(cart.length===0){

cartItems.innerHTML="<h2>🛒 Cart Empty</h2>";

cartTotal.textContent="₹0";

return;

}

cart.forEach(item=>{

total+=item.price*item.qty;

cartItems.innerHTML+=`

<div class="cartCard">

<h3>${item.name}</h3>

<p>${formatPrice(item.price)}</p>

<p>Qty : ${item.qty}</p>

<button onclick="increaseQty(${item.id})">

➕

</button>

<button onclick="decreaseQty(${item.id})">

➖

</button>

<button onclick="removeCart(${item.id})">

🗑 Remove

</button>

<hr>

</div>

`;

});

cartTotal.textContent=formatPrice(total);

}

/* ===========================
   CART FUNCTIONS
===========================*/

function increaseQty(id){

cart.find(

item=>item.id===id

).qty++;

saveData();

renderCart();

}

function decreaseQty(id){

const item=

cart.find(

p=>p.id===id

);

item.qty--;

if(item.qty<=0){

removeCart(id);

return;

}

saveData();

renderCart();

}

function removeCart(id){

cart=

cart.filter(

item=>item.id!==id

);

saveData();

renderCart();

showToast("🗑 Removed");

}

/* ===========================
   WISHLIST
===========================*/

function renderWishlist(){

wishlistItems.innerHTML="";

if(wishlist.length===0){

wishlistItems.innerHTML="<h2>❤️ Wishlist Empty</h2>";

return;

}

wishlist.forEach(item=>{

wishlistItems.innerHTML+=`

<div class="wishCard">

<h3>${item.name}</h3>

<p>${formatPrice(item.price)}</p>

<button onclick="addToCart(${item.id})">

🛒 Add Cart

</button>

<button onclick="toggleWishlist(${item.id})">

❌ Remove

</button>

<hr>

</div>

`;

});

}

/* ===========================
   PRODUCT MODAL
===========================*/

function openProduct(id){

const product=

products.find(

item=>item.id===id

);

modalBody.innerHTML=`

<img

src="${product.image}"

style="width:100%;
height:350px;
object-fit:cover;
border-radius:18px;">

<h1>${product.name}</h1>

<h3>

⭐ ${product.rating}

</h3>

<p>

${product.description}

</p>

<h2>

${formatPrice(product.price)}

</h2>

<button
onclick="addToCart(${product.id})">

🛒 Add To Cart

</button>

`;

productModal.classList.add("active");

}

document.getElementById("closeModal").onclick=()=>{

productModal.classList.remove("active");

};

window.onclick=(e)=>{

if(e.target===productModal){

productModal.classList.remove("active");

}

};

/* ===========================
   CHECKOUT
===========================*/

document.getElementById("checkoutBtn").onclick=()=>{

if(cart.length===0){

showToast("🛒 Cart Empty");

return;

}

showToast("🎉 Order Placed Successfully");

cart=[];

saveData();

renderCart();

cartDrawer.classList.remove("active");

};


/* ==========================================
   APP.JS - PART 6 (FINAL)
   FAQ • NEWSLETTER • CONTACT • MENU
==========================================*/

/* ===========================
   FAQ
===========================*/

document

.querySelectorAll(".faqQuestion")

.forEach(question=>{

question.onclick=()=>{

const answer=

question.nextElementSibling;

document

.querySelectorAll(".faqAnswer")

.forEach(item=>{

if(item!==answer){

item.style.display="none";

}

});

answer.style.display=

answer.style.display==="block"

?

"none"

:

"block";

};

});

/* ===========================
   NEWSLETTER
===========================*/

document

.getElementById("subscribeBtn")

.onclick=()=>{

const email=

document

.getElementById("newsletterEmail")

.value

.trim();

const pattern=

/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if(email===""){

showToast(

"📧 Enter Email"

);

return;

}

if(!pattern.test(email)){

showToast(

"❌ Invalid Email"

);

return;

}

showToast(

"🎉 Subscribed Successfully"

);

document

.getElementById("newsletterEmail")

.value="";

};

/* ===========================
   CONTACT FORM
===========================*/

document

.getElementById("contactForm")

.addEventListener(

"submit",

function(e){

e.preventDefault();

showToast(

"📨 Message Sent"

);

this.reset();

}

);

/* ===========================
   MOBILE MENU
===========================*/

const menuBtn=

document.getElementById("menuBtn");

const navLinks=

document.querySelector(".navLinks");

menuBtn.onclick=()=>{

navLinks.classList.toggle("active");

};

/* ===========================
   SCROLL BUTTON
===========================*/

const scrollBtn=

document.getElementById("scrollTop");

window.addEventListener(

"scroll",

()=>{

if(window.scrollY>400){

scrollBtn.style.display="block";

}

else{

scrollBtn.style.display="none";

}

}

);

scrollBtn.onclick=()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

};

/* ===========================
   SIMPLE HASH ROUTING
===========================*/

window.addEventListener(

"hashchange",

()=>{

const id=

location.hash.replace("#","");

if(!id) return;

const section=

document.getElementById(id);

if(section){

section.scrollIntoView({

behavior:"smooth"

});

}

});

/* ===========================
   ESC KEY
===========================*/

document.addEventListener(

"keydown",

e=>{

if(e.key==="Escape"){

cartDrawer.classList.remove("active");

wishlistDrawer.classList.remove("active");

productModal.classList.remove("active");

}

});

/* ===========================
   INTERSECTION ANIMATION
===========================*/

const observer=

new IntersectionObserver(

entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("fadeIn");

}

});

},

{

threshold:.2

}

);

document

.querySelectorAll(

".productCard,.categoryCard,.offerBox,.featureCard,.testimonialCard,.aboutCard,.statCard"

)

.forEach(card=>{

observer.observe(card);

});

/* ===========================
   INITIAL LOAD
===========================*/

updateCounters();

renderProducts(filteredProducts);

renderCart();

renderWishlist();

/* ===========================
   CONSOLE
===========================*/

console.log(

"%c🛒 NovaCart Loaded",

"color:#4f46e5;font-size:18px;font-weight:bold"

);

console.log(

"%cMade with HTML • CSS • JavaScript ❤️",

"color:#10b981;font-size:14px"

);

/* ==========================================
               END OF APP.JS
==========================================*/