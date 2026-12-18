// BAHA STOR — غيّر رقم WhatsApp في السطر أدناه قبل استقبال الطلبات.
const WHATSAPP_NUMBER = ""; // مثال: 212600000000 بدون +

const products = [
 {id:1,name:"خزانة ملابس عصرية",category:"المنزل",price:380,old:510,discount:25,rating:"4.8",image:"https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=500&q=80"},
 {id:2,name:"مجفف شعر احترافي",category:"الجمال",price:220,old:315,discount:30,rating:"4.7",image:"https://images.unsplash.com/photo-1522338242992-e1a54906a8da?auto=format&fit=crop&w=500&q=80"},
 {id:3,name:"منظم ملابس محمول",category:"التنظيم",price:145,old:170,discount:15,rating:"4.5",image:"https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=500&q=80"},
 {id:4,name:"مكواة شعر سيراميك",category:"الجمال",price:175,old:219,discount:20,rating:"4.6",image:"https://images.unsplash.com/photo-1526947425960-945c6e72858f?auto=format&fit=crop&w=500&q=80"},
 {id:5,name:"مرآة ديكور أنيقة",category:"المنزل",price:190,old:240,discount:20,rating:"4.8",image:"https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=500&q=80"},
 {id:6,name:"منظم أدوات المنزل",category:"التنظيم",price:89,old:110,discount:19,rating:"4.4",image:"https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=500&q=80"},
 {id:7,name:"سماعات لاسلكية",category:"الإلكترونيات",price:199,old:260,discount:23,rating:"4.7",image:"https://images.unsplash.com/photo-1504695633111-4f4f4f3f4f3f?auto=format&fit=crop&w=500&q=80"},
 {id:8,name:"مصباح ديكور عصري",category:"المنزل",price:129,old:160,discount:19,rating:"4.6",image:"https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=500&q=80"}
];
let cart = [];
let activeCategory = "الكل";
const grid = document.getElementById("productGrid");
const toast = document.getElementById("toast");
function showToast(message){toast.textContent=message;toast.classList.add("show");setTimeout(()=>toast.classList.remove("show"),2100)}
function renderProducts(){
 const term=(document.getElementById("searchInput").value||"").trim().toLowerCase();
 const filtered=products.filter(p=>(activeCategory==="الكل"||p.category===activeCategory)&&p.name.toLowerCase().includes(term));
 grid.innerHTML=filtered.length?filtered.map(p=>`<article class="product-card">
  <span class="discount">-${p.discount}%</span>
  <img class="product-image" src="${p.image}" alt="${p.name}" loading="lazy" onerror="this.src='https://placehold.co/300x300/f1f5f2/0b6548?text=BAHA+STOR'">
  <div class="product-info"><div class="product-name">${p.name}</div><div class="rating">★★★★★ <small>${p.rating}</small></div>
  <div class="price">${p.price} DH <span class="old-price">${p.old} DH</span></div>
  <button class="add-btn" onclick="addToCart(${p.id})">أضف للسلة</button></div></article>`).join(""):'<p style="grid-column:1/-1;text-align:center;color:#718078">ما لقينا حتى منتوج بهاد الاسم.</p>';
}
function addToCart(id){const item=cart.find(x=>x.id===id);if(item)item.qty++;else cart.push({id,qty:1});renderCart();showToast("تزاد المنتوج للسلة ✓")}
function changeQty(id,delta){const item=cart.find(x=>x.id===id);if(!item)return;item.qty+=delta;if(item.qty<=0)cart=cart.filter(x=>x.id!==id);renderCart()}
function renderCart(){
 const count=cart.reduce((s,x)=>s+x.qty,0);document.getElementById("cartCount").textContent=count;
 const total=cart.reduce((s,x)=>s+x.qty*products.find(p=>p.id===x.id).price,0);
 document.getElementById("cartTotal").textContent=total+" DH";
 const area=document.getElementById("cartItems");
 area.innerHTML=cart.length?cart.map(x=>{const p=products.find(z=>z.id===x.id);return `<div class="cart-line"><img src="${p.image}" alt=""><div class="cart-line-info"><strong>${p.name}</strong><small>${p.price} DH</small></div><div class="qty-controls"><button onclick="changeQty(${p.id},-1)">−</button><b>${x.qty}</b><button onclick="changeQty(${p.id},1)">+</button></div></div>`}).join(""):'<p class="empty-cart">السلة ديالك مازال خاوية.</p>';
}
function toggleCart(open){document.getElementById("cartPanel").classList.toggle("open",open);document.getElementById("overlay").classList.toggle("show",open)}
document.getElementById("cartOpen").onclick=()=>toggleCart(true);
document.getElementById("cartClose").onclick=()=>toggleCart(false);
document.getElementById("overlay").onclick=()=>toggleCart(false);
document.getElementById("searchToggle").onclick=()=>{document.getElementById("searchWrap").classList.toggle("show");document.getElementById("searchInput").focus()};
document.getElementById("searchInput").addEventListener("input",renderProducts);
document.querySelectorAll(".category").forEach(btn=>btn.addEventListener("click",()=>{document.querySelector(".category.active").classList.remove("active");btn.classList.add("active");activeCategory=btn.dataset.category;renderProducts()}));
document.getElementById("checkoutBtn").onclick=()=>{
 if(!cart.length){showToast("السلة خاوية، زيد شي منتوج الأول");return}
 if(!WHATSAPP_NUMBER){showToast("خاصك تزيد رقم WhatsApp فملف script.js");return}
 const lines=cart.map(x=>{const p=products.find(z=>z.id===x.id);return `• ${p.name} × ${x.qty} = ${p.price*x.qty} DH`}).join("%0A");
 const total=cart.reduce((s,x)=>s+x.qty*products.find(p=>p.id===x.id).price,0);
 const msg=`السلام عليكم، بغيت نأكد هاد الطلب من BAHA STOR:%0A${lines}%0Aالمجموع: ${total} DH`;
 window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`,"_blank");
};
document.getElementById("menuToggle").onclick=()=>{document.getElementById("categories").scrollIntoView({behavior:"smooth"})};
document.getElementById("wishlistNav").onclick=()=>showToast("قريبا: لائحة المفضلة");
document.getElementById("accountNav").onclick=()=>showToast("قريبا: حساب الزبون");
renderProducts();renderCart();
