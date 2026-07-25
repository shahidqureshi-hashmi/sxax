// ===== Sher Watches — cart state (persisted in localStorage) =====
const CART_KEY = "sher_watches_cart";

function getCart(){
  try{
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
  }catch(e){ return []; }
}

function saveCart(cart){
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartCount();
}

function addToCart(productId){
  const cart = getCart();
  const existing = cart.find(i => i.id === productId);
  if(existing){ existing.qty += 1; }
  else{ cart.push({ id: productId, qty: 1 }); }
  saveCart(cart);
}

function changeQty(productId, delta){
  const cart = getCart();
  const item = cart.find(i => i.id === productId);
  if(!item) return;
  item.qty += delta;
  const next = item.qty <= 0 ? cart.filter(i => i.id !== productId) : cart;
  saveCart(next);
  renderCartDrawer();
}

function removeFromCart(productId){
  saveCart(getCart().filter(i => i.id !== productId));
  renderCartDrawer();
}

function cartTotal(){
  const cart = getCart();
  return cart.reduce((sum, item) => {
    const p = PRODUCTS.find(p => p.id === item.id);
    return sum + (p ? p.price * item.qty : 0);
  }, 0);
}

function cartCount(){
  return getCart().reduce((n, i) => n + i.qty, 0);
}

function updateCartCount(){
  const el = document.getElementById("cartCount");
  if(el) el.textContent = cartCount();
}

function clearCart(){
  localStorage.removeItem(CART_KEY);
  updateCartCount();
}

// ---- Cart drawer UI (used on index.html) ----
function renderCartDrawer(){
  const wrap = document.getElementById("drawerItems");
  const totalEl = document.getElementById("drawerTotal");
  if(!wrap) return;

  const cart = getCart();
  if(cart.length === 0){
    wrap.innerHTML = `<p class="drawer-empty">Aapka cart khaali hai. Watches browse karein aur "Add to Cart" dabayein.</p>`;
    if(totalEl) totalEl.textContent = formatPKR(0);
    return;
  }

  wrap.innerHTML = cart.map(item => {
    const p = PRODUCTS.find(p => p.id === item.id);
    if(!p) return "";
    return `
      <div class="d-item">
        ${watchSVG(p.gold)}
        <div class="d-item-info">
          <div class="d-item-name">${p.name}</div>
          <div class="d-item-price">${formatPKR(p.price)} × ${item.qty}</div>
        </div>
        <div class="d-qty">
          <button onclick="changeQty('${p.id}',-1)">−</button>
          <span>${item.qty}</span>
          <button onclick="changeQty('${p.id}',1)">+</button>
        </div>
        <span class="d-remove" onclick="removeFromCart('${p.id}')">Remove</span>
      </div>`;
  }).join("");

  if(totalEl) totalEl.textContent = formatPKR(cartTotal());
}

function openCart(){
  document.getElementById("overlay").classList.add("open");
  document.getElementById("drawer").classList.add("open");
  renderCartDrawer();
}
function closeCart(){
  document.getElementById("overlay").classList.remove("open");
  document.getElementById("drawer").classList.remove("open");
}

document.addEventListener("DOMContentLoaded", updateCartCount);
