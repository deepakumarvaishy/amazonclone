
    // Demo product data
    const products = [
      {id:1,title:'Wireless Headphones',price:1299,category:'electronics',img:'https://picsum.photos/seed/h1/400/300'},
      {id:2,title:'Smart Watch',price:2599,category:'electronics',img:'https://picsum.photos/seed/h2/400/300'},
      {id:3,title:'The Pragmatic Programmer (Book)',price:799,category:'books',img:'https://picsum.photos/seed/b1/400/300'},
      {id:4,title:'Coffee Maker',price:3499,category:'home',img:'https://picsum.photos/seed/h3/400/300'},
      {id:5,title:'Bluetooth Speaker',price:999,category:'electronics',img:'https://picsum.photos/seed/h4/400/300'},
      {id:6,title:'Ceramic Vase',price:599,category:'home',img:'https://picsum.photos/seed/h5/400/300'},
      {id:7,title:'JavaScript: The Good Parts',price:699,category:'books',img:'https://picsum.photos/seed/b2/400/300'},
      {id:8,title:'LED Desk Lamp',price:1199,category:'home',img:'https://picsum.photos/seed/h6/400/300'}
    ];

    // Simple cart state
    const cart = {};

    // DOM refs
    const productGrid = document.getElementById('productGrid');
    const resultCount = document.getElementById('resultCount');
    const cartCount = document.getElementById('cartCount');
    const cartDrawer = document.getElementById('cartDrawer');
    const cartBody = document.getElementById('cartBody');
    const cartTotal = document.getElementById('cartTotal');

    // Render products
    function renderProducts(list){
      productGrid.innerHTML='';
      list.forEach(p=>{
        const el = document.createElement('div');
        el.className='card product';
        el.innerHTML = `
          <img src="${p.img}" alt="${escapeHtml(p.title)}"/>
          <div class="title">${escapeHtml(p.title)}</div>
          <div class="price">₹${p.price.toLocaleString()}</div>
          <div style="font-size:13px;color:#666">Category: ${p.category}</div>
          <div class="btns">
            <button class="add">Add to cart</button>
            <button class="details">View</button>
          </div>
        `;
        // add to cart
        el.querySelector('.add').addEventListener('click',()=>{
          addToCart(p.id);
        });
        // details (simple alert)
        el.querySelector('.details').addEventListener('click',()=>{
          alert(p.title + '\n\nPrice: ₹' + p.price + '\nCategory: ' + p.category);
        });
        productGrid.appendChild(el);
      });
      resultCount.textContent = list.length;
    }

    // Search/filter/sort
    function applyFilters(){
      const q = document.getElementById('searchInput').value.trim().toLowerCase();
      const cat = document.querySelector('input[name="category"]:checked').value;
      let filtered = products.filter(p=>{
        const matchQ = !q || p.title.toLowerCase().includes(q);
        const matchC = cat==='all' || p.category===cat;
        return matchQ && matchC;
      });
      const sortVal = document.getElementById('sortSelect').value;
      if(sortVal==='price-asc') filtered.sort((a,b)=>a.price-b.price);
      if(sortVal==='price-desc') filtered.sort((a,b)=>b.price-a.price);
      renderProducts(filtered);
    }

    document.getElementById('searchBtn').addEventListener('click',applyFilters);
    document.getElementById('searchInput').addEventListener('keyup',e=>{ if(e.key==='Enter') applyFilters(); });
    document.getElementById('sortSelect').addEventListener('change',applyFilters);
    document.querySelectorAll('input[name="category"]').forEach(r=>r.addEventListener('change',applyFilters));

    // Cart functions
    function addToCart(id){
      cart[id] = (cart[id] || 0) + 1;
      updateCartUI();
    }
    function removeFromCart(id){
      delete cart[id];
      updateCartUI();
    }
    function changeQty(id, qty){
      if(qty<=0){ removeFromCart(id); return; }
      cart[id] = qty;
      updateCartUI();
    }
    function updateCartUI(){
      const ids = Object.keys(cart);
      const totalItems = ids.reduce((s,i)=>s+cart[i],0);
      if(totalItems>0){ cartCount.style.display='block'; cartCount.textContent = totalItems; } else cartCount.style.display='none';

      // render drawer
      cartBody.innerHTML='';
      let total = 0;
      ids.forEach(i=>{
        const p = products.find(x=>x.id==i);
        const qty = cart[i];
        total += p.price * qty;
        const div = document.createElement('div');
        div.className='cart-item';
        div.innerHTML = `
          <img src="${p.img}" alt="${escapeHtml(p.title)}"/>
          <div style="flex:1">
            <div style="font-weight:600">${escapeHtml(p.title)}</div>
            <div style="color:#555;font-size:13px">₹${p.price} x ${qty} = ₹${p.price*qty}</div>
            <div style="margin-top:6px;display:flex;gap:6px;align-items:center">
              <button data-id="${i}" class="dec">-</button>
              <input data-id="${i}" class="qty" value="${qty}" style="width:44px;padding:4px;border-radius:4px;border:1px solid #ddd;text-align:center" />
              <button data-id="${i}" class="inc">+</button>
              <button data-id="${i}" class="rm" style="margin-left:auto;background:transparent;border:0;color:#b12704;cursor:pointer">Remove</button>
            </div>
          </div>
        `;
        cartBody.appendChild(div);
      });
      cartTotal.textContent = '₹' + total.toLocaleString();

      // attach events
      cartBody.querySelectorAll('.inc').forEach(b=>b.addEventListener('click',e=>{
        const id = e.target.dataset.id; changeQty(id, (cart[id]||0) + 1);
      }));
      cartBody.querySelectorAll('.dec').forEach(b=>b.addEventListener('click',e=>{
        const id = e.target.dataset.id; changeQty(id, (cart[id]||0) - 1);
      }));
      cartBody.querySelectorAll('.rm').forEach(b=>b.addEventListener('click',e=>{
        const id = e.target.dataset.id; removeFromCart(id);
      }));
      cartBody.querySelectorAll('.qty').forEach(inp=>inp.addEventListener('change',e=>{
        const id = e.target.dataset.id; const v = parseInt(e.target.value)||0; changeQty(id, v);
      }));
    }

    // Cart drawer toggle
    document.getElementById('cartBtn').addEventListener('click',()=>{
      cartDrawer.classList.toggle('open');
      updateCartUI();
    });

    document.getElementById('checkoutBtn').addEventListener('click',()=>{
      alert('This demo does not process payments.\nCart total: ' + cartTotal.textContent);
    });

    // Utility: escape HTML
    function escapeHtml(text){
      return text.replace(/[&"'<>]/g, c=>({ '&':'&amp;','"':'&quot;','\'':'&#39;','<':'&lt;','>':'&gt;' }[c]));
    }

    // Initial render
    renderProducts(products);
  