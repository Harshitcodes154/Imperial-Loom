// ===== Imperial Loom — app.js =====

var cartCount = 0;
var cartTotal = 0;
var cartItems = [];
var wishlistCount = 0;

// ===== CART FUNCTIONS =====

function addToCart(btn, name, price) {
  cartCount++;
  cartTotal += price;
  cartItems.push({ name: name, price: price });

  document.getElementById('cart-count').textContent = cartCount;
  updateCartSidebar();
  showToast('Added to cart — ' + name);
}

function buyNow(name, price) {
  addToCart(null, name, price);
  setTimeout(openCart, 300);
}

function openCart() {
  document.getElementById('cart-sidebar').classList.add('open');
  document.getElementById('cart-overlay').classList.add('open');
}

function closeCart() {
  document.getElementById('cart-sidebar').classList.remove('open');
  document.getElementById('cart-overlay').classList.remove('open');
}

function updateCartSidebar() {
  var countEl = document.getElementById('cart-count-sidebar');
  var totalEl = document.getElementById('cart-total');
  var footerEl = document.getElementById('cart-footer');
  var itemsEl = document.getElementById('cart-items');

  countEl.textContent = '(' + cartCount + ' item' + (cartCount !== 1 ? 's' : '') + ')';
  totalEl.textContent = '₹' + cartTotal.toLocaleString('en-IN');

  if (cartItems.length > 0) {
    footerEl.style.display = 'block';
    var html = '';
    cartItems.forEach(function(item, i) {
      html += '<div class="cart-item">' +
        '<div class="cart-item-icon">🛍</div>' +
        '<div class="cart-item-info">' +
          '<div class="cart-item-name">' + item.name + '</div>' +
          '<div class="cart-item-price">₹' + item.price.toLocaleString('en-IN') + '</div>' +
        '</div>' +
        '<button class="cart-item-remove" onclick="removeCartItem(' + i + ')">✕</button>' +
      '</div>';
    });
    itemsEl.innerHTML = html;
  } else {
    footerEl.style.display = 'none';
    itemsEl.innerHTML = '<div class="cart-empty">Your cart is empty.<br>Start shopping above!</div>';
  }
}

function removeCartItem(index) {
  cartTotal -= cartItems[index].price;
  cartItems.splice(index, 1);
  cartCount--;
  document.getElementById('cart-count').textContent = cartCount;
  updateCartSidebar();
}

// ===== WISHLIST =====

function toggleFav(el) {
  el.classList.toggle('active');
  if (el.classList.contains('active')) {
    el.textContent = '♥';
    wishlistCount++;
    showToast('Added to wishlist');
  } else {
    el.textContent = '♡';
    wishlistCount = Math.max(0, wishlistCount - 1);
  }
}

// ===== FILTERS =====

function filterToggle(btn) {
  document.querySelectorAll('.filter-chip').forEach(function(b) {
    b.classList.remove('on');
  });
  btn.classList.add('on');
}

// ===== SIZE PILLS =====

document.querySelectorAll('.size-pill').forEach(function(p) {
  p.addEventListener('click', function() {
    var parent = this.closest('.prod-sizes');
    parent.querySelectorAll('.size-pill').forEach(function(x) {
      x.classList.remove('active');
    });
    this.classList.add('active');
  });
});

// ===== SCROLL HELPERS =====

function scrollToProducts() {
  document.getElementById('products-section').scrollIntoView({ behavior: 'smooth' });
}

function scrollToStory() {
  document.getElementById('story-section').scrollIntoView({ behavior: 'smooth' });
}

// ===== NEWSLETTER =====

function subscribeNL() {
  var inp = document.getElementById('nl-email');
  if (inp.value && inp.value.includes('@')) {
    inp.value = '';
    inp.placeholder = 'You\'re subscribed — thank you!';
    inp.style.color = '#B8975A';
    showToast('Welcome to the Imperial Loom inner circle!');
  } else {
    showToast('Please enter a valid email address.');
  }
}

// ===== TOAST =====

function showToast(msg) {
  var t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(function() { t.classList.remove('show'); }, 2500);
}
