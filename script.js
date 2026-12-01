const products = [
  {id:1,name:"Classic Fit Linen Shirt",category:"Shirts",price:399,offer:true,image:"https://i.pinimg.com/736x/f2/7e/fe/f27efe8eb1cf32a628d8006ebe610820.jpg",tag:"OFFER SHIRT"},
  {id:2,name:"Premium Everyday Shirt",category:"Shirts",price:600,offer:true,image:"https://i.pinimg.com/1200x/eb/ea/f2/ebeaf2646612fe993e6fa9a237e6fb81.jpg",tag:"QUALITY SHIRT"},
  {id:3,name:"Elite Shirt",category:"Shirts",price:499,offer:true,image:"https://images.unsplash.com/photo-1603252109303-2751441dd157?auto=format&fit=crop&w=700&q=80",tag:"QUALITY SHIRT"},
  {id:4,name:"Denim Blue Jeans",category:"Jeans Pant",price:899,image:"https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=700&q=80",tag:"BESTSELLER"},
  {id:5,name:"Baggy Denim Jeans",category:"Jeans Pant",price:799,image:"https://i.pinimg.com/736x/f1/85/0e/f1850e33e0fb996986a0894af75fac73.jpg"},
  {id:6,name:"Momfit Denim jeans",category:"Jeans Pant",price:699,image:"https://i.pinimg.com/1200x/e0/f3/b2/e0f3b26ef4bd5e7b66711ba7ee843229.jpg"},
  {id:7,name:"Linen Cotton Pant",category:"Cotton Pant",price:749,image:"https://i.pinimg.com/736x/a2/5c/9d/a25c9da85efb36f86b61ee6b11f8d842.jpg"},
  {id:8,name:"Comfort Track Pant",category:"Tracks",price:499,image:"https://i.pinimg.com/736x/cf/a6/3d/cfa63deb18bfceae367666ed94734096.jpg"},
  {id:9,name:"Sport Track Pant",category:"Tracks",price:649,image:"https://i.pinimg.com/1200x/52/03/f3/5203f3dd939f085a49b4f24c5ff9997b.jpg"},
  {id:10,name:"Weekend Casual Shorts",category:"Shorts",price:399,image:"https://i.pinimg.com/1200x/17/9a/17/179a17b89fa8baed680d37c087d79bf4.jpg"},
  {id:11,name:"Casual Hoodie",category:"T-Shirts",price:349,image:"https://i.pinimg.com/1200x/55/f9/09/55f90989f595436126d25600e5b6f1a9.jpg"},
  {id:12,name:"Casual T-Shirt",category:"T-Shirts",price:299,image:"https://i.pinimg.com/736x/32/87/78/328778e463e94f45585e42b4c6899c80.jpg",tag:"POPULAR"},
  {id:13,name:"Premium Polo T-Shirt",category:"T-Shirts",price:349,image:"https://i.pinimg.com/736x/06/94/95/0694956326dccb6f54ffebbc65d51e10.jpg"}
];
// Replace any unavailable sample image with a reliable fashion image.
products[1].image = "https://i.pinimg.com/1200x/eb/ea/f2/ebeaf2646612fe993e6fa9a237e6fb81.jpg";
products[12].image = "https://i.pinimg.com/736x/06/94/95/0694956326dccb6f54ffebbc65d51e10.jpg";

let activeCategory = "All";
let cart = [];
const productGrid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const cartOverlay = document.getElementById("cartOverlay");
const toast = document.getElementById("toast");
let toastTimer;

function money(value){return "₹" + value.toLocaleString("en-IN");}
function showToast(message){
  toast.textContent = message; toast.classList.add("show");
  clearTimeout(toastTimer); toastTimer = setTimeout(()=>toast.classList.remove("show"),2200);
}
function renderProducts(){
  const term = searchInput.value.trim().toLowerCase();
  const filtered = products.filter(p => (activeCategory==="All" || p.category===activeCategory) && (p.name.toLowerCase().includes(term) || p.category.toLowerCase().includes(term)));
  document.getElementById("resultCount").textContent = `Showing ${filtered.length} ${filtered.length===1?"product":"products"}`;
  productGrid.innerHTML = filtered.length ? filtered.map(p=>`
    <article class="product-card">
      <div class="product-image">
        <img src="${p.image}" alt="${p.name}" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=700&q=80'">
        ${p.tag?`<span class="product-tag">${p.tag}</span>`:""}
        <button class="add-button" data-add="${p.id}">ADD TO BAG +</button>
      </div>
      <div class="product-info"><h3>${p.name}</h3><div class="product-meta"><span>${p.category}</span><strong>${money(p.price)}</strong></div></div>
    </article>`).join("") : `<div class="no-results">No products found. Try another search.</div>`;
}
function addToCart(id){
  const item = cart.find(x=>x.id===id);
  if(item) item.qty++; else cart.push({id,qty:1});
  renderCart(); showToast("Added to your bag");
}
function renderCart(){
  const count = cart.reduce((sum,x)=>sum+x.qty,0);
  document.getElementById("cartCount").textContent=count;
  const container=document.getElementById("cartItems");
  if(!cart.length){container.innerHTML='<p class="empty-cart">Your bag is waiting for a great style.</p>';}
  else{
    container.innerHTML=cart.map(item=>{
      const p=products.find(x=>x.id===item.id);
      return `<div class="cart-item"><img src="${p.image}" alt=""><div class="cart-item-detail"><b>${p.name}</b><p>${money(p.price)} each</p><div class="quantity"><button data-qty="${p.id}" data-change="-1" aria-label="Decrease quantity">−</button><span>${item.qty}</span><button data-qty="${p.id}" data-change="1" aria-label="Increase quantity">+</button></div></div><b>${money(p.price*item.qty)}</b></div>`;
    }).join("");
  }
  const total=cart.reduce((sum,item)=>sum+products.find(p=>p.id===item.id).price*item.qty,0);
  document.getElementById("cartTotal").textContent=money(total);
}
function openCart(){cartOverlay.classList.add("open");cartOverlay.setAttribute("aria-hidden","false");}
function closeCart(){cartOverlay.classList.remove("open");cartOverlay.setAttribute("aria-hidden","true");}

productGrid.addEventListener("click",e=>{const button=e.target.closest("[data-add]");if(button)addToCart(Number(button.dataset.add));});
document.getElementById("categoryList").addEventListener("click",e=>{
  const button=e.target.closest("[data-category]");if(!button)return;
  activeCategory=button.dataset.category;
  document.querySelectorAll(".category-chip").forEach(x=>x.classList.toggle("active",x===button));
  renderProducts();
});
searchInput.addEventListener("input",renderProducts);
document.getElementById("cartButton").addEventListener("click",openCart);
document.getElementById("closeCart").addEventListener("click",closeCart);
document.getElementById("continueShopping").addEventListener("click",closeCart);
cartOverlay.addEventListener("click",e=>{if(e.target===cartOverlay)closeCart();});
document.getElementById("cartItems").addEventListener("click",e=>{
  const button=e.target.closest("[data-qty]");if(!button)return;
  const id=Number(button.dataset.qty), item=cart.find(x=>x.id===id);
  item.qty+=Number(button.dataset.change);if(item.qty<=0)cart=cart.filter(x=>x.id!==id);
  renderCart();
});
document.getElementById("offerButton").addEventListener("click",()=>{
  activeCategory="Shirts";
  document.querySelectorAll(".category-chip").forEach(x=>x.classList.toggle("active",x.dataset.category==="Shirts"));
  searchInput.value="";
  renderProducts();
  document.getElementById("collection").scrollIntoView({behavior:"smooth"});
});
document.getElementById("menuToggle").addEventListener("click",()=>document.getElementById("mainNav").classList.toggle("open"));
document.querySelectorAll("#mainNav a").forEach(a=>a.addEventListener("click",()=>document.getElementById("mainNav").classList.remove("open")));
document.getElementById("year").textContent=new Date().getFullYear();
renderProducts();renderCart();
