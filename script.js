// Simple front-end store logic
const products = [
  { id:1, title:'Classic White T-Shirt', price:12.00, img:'assets/placeholder1.jpg' },
  { id:2, title:'Blue Denim Jacket', price:45.00, img:'assets/placeholder2.jpg' },
  { id:3, title:'Slim Fit Chinos', price:28.50, img:'assets/placeholder3.jpg' },
  { id:4, title:'Summer Dress', price:30.00, img:'assets/placeholder4.jpg' }
];

const cart = [];

function format(n){ return n.toFixed(2); }

function renderProducts(){
  const grid = document.getElementById('product-grid');
  for(const p of products){
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <img src="${p.img}" alt="${p.title}">
      <h4>${p.title}</h4>
      <p class="price">USD ${format(p.price)}</p>
      <button class="add">Add to cart</button>
    `;
    const btn = card.querySelector('button.add');
    btn.addEventListener('click', ()=> addToCart(p));
    grid.appendChild(card);
  }
}

function addToCart(product){
  const found = cart.find(i=>i.id===product.id);
  if(found) found.qty++;
  else cart.push({ ...product, qty:1 });
  updateCartCount();
}

function updateCartCount(){
  const count = cart.reduce((s,i)=> s + i.qty, 0);
  document.getElementById('cart-count').textContent = count;
}

function openCart(){
  document.getElementById('cart-modal').classList.remove('hidden');
  renderCartItems();
}

function closeCart(){
  document.getElementById('cart-modal').classList.add('hidden');
}

function renderCartItems(){
  const container = document.getElementById('cart-items');
  container.innerHTML = '';
  if(cart.length===0){ container.innerHTML = '<p>Your cart is empty.</p>'; document.getElementById('cart-total').textContent='0.00'; return; }
  let total = 0;
  for(const item of cart){
    total += item.price * item.qty;
    const el = document.createElement('div');
    el.className = 'cart-item';
    el.innerHTML = `
      <img src="${item.img}" alt="${item.title}">
      <div style="flex:1">
        <strong>${item.title}</strong>
        <div>USD ${format(item.price)} × ${item.qty}</div>
        <div style="margin-top:.5rem">
          <button data-id="${item.id}" class="dec">−</button>
          <button data-id="${item.id}" class="inc">+</button>
          <button data-id="${item.id}" class="rem">Remove</button>
        </div>
      </div>
    `;
    container.appendChild(el);
  }
  document.getElementById('cart-total').textContent = format(total);
  // attach handlers
  container.querySelectorAll('button.inc').forEach(b=>{
    b.addEventListener('click', ()=> {
      const id = Number(b.dataset.id); cart.find(i=>i.id===id).qty++; renderCartItems(); updateCartCount();
    });
  });
  container.querySelectorAll('button.dec').forEach(b=>{
    b.addEventListener('click', ()=> {
      const id = Number(b.dataset.id); const it = cart.find(i=>i.id===id); it.qty--; if(it.qty<=0) cart.splice(cart.indexOf(it),1); renderCartItems(); updateCartCount();
    });
  });
  container.querySelectorAll('button.rem').forEach(b=>{
    b.addEventListener('click', ()=> {
      const id = Number(b.dataset.id); const idx = cart.findIndex(i=>i.id===id); if(idx>-1) cart.splice(idx,1); renderCartItems(); updateCartCount();
    });
  });
}

document.addEventListener('DOMContentLoaded', ()=>{
  document.getElementById('year').textContent = new Date().getFullYear();
  renderProducts();
  document.getElementById('cartBtn').addEventListener('click', openCart);
  document.getElementById('close-cart').addEventListener('click', closeCart);
  document.getElementById('checkout').addEventListener('click', ()=> {
    // Basic checkout flow: show contact instructions
    alert('To complete your order, please contact Jaison at +263 77 000 0000 or email jaison@example.com. Include items in your cart and your delivery address.');
  });
});
