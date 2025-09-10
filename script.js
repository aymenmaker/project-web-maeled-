// Cart functionality
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Update cart count in header
function updateCartCount() {
  const count = cart.reduce((total, item) => total + item.quantity, 0);
  const cartCountElements = document.querySelectorAll('.cart-count, #panier-count');
  
  cartCountElements.forEach(el => {
    el.textContent = count;
  });
}

// Add to cart functionality
function setupAddToCartButtons() {
  document.addEventListener('click', function(e) {
    if (e.target.classList.contains('add-to-cart')) {
      e.preventDefault();
      
      const id = e.target.dataset.id;
      const name = e.target.dataset.name;
      const price = parseFloat(e.target.dataset.price);
      
      const existingItem = cart.find(item => item.id === id);
      
      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        cart.push({ id, name, price, quantity: 1 });
      }
      
      localStorage.setItem('cart', JSON.stringify(cart));
      updateCartCount();
      
      // Show confirmation
      alert(`${name} has been added to your cart! (${name} a été ajouté à votre panier!)`);
    }
  });
}

// Display cart items
function displayCartItems() {
  const cartContainer = document.querySelector('.cart-items, #panier-items');
  
  if (!cartContainer) return;
  
  if (cart.length === 0) {
    cartContainer.innerHTML = '<p class="empty-cart">Your cart is empty (Votre panier est vide)</p>';
    const checkoutBtn = document.querySelector('.checkout-btn, .checkout-button');
    if (checkoutBtn) checkoutBtn.disabled = true;
    return;
  }
  
  cartContainer.innerHTML = '';
  
  let subtotal = 0;
  
  cart.forEach(item => {
    const itemTotal = item.price * item.quantity;
    subtotal += itemTotal;
    
    const itemEl = document.createElement('div');
    itemEl.className = 'cart-item';
    itemEl.innerHTML = `
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">${item.price.toFixed(2)} €</div>
      </div>
      <div class="cart-item-actions">
        <input type="number" class="cart-item-quantity" value="${item.quantity}" min="1" data-id="${item.id}">
        <button class="remove-item" data-id="${item.id}">×</button>
      </div>
    `;
    
    cartContainer.appendChild(itemEl);
  });
  
  // Update totals
  const subtotalEl = document.querySelector('.subtotal, #subtotal');
  const totalEl = document.querySelector('.total, #total');
  const checkoutBtn = document.querySelector('.checkout-btn, .checkout-button');
  
  if (subtotalEl) subtotalEl.textContent = subtotal.toFixed(2) + ' €';
  if (totalEl) totalEl.textContent = (subtotal + 2).toFixed(2) + ' €';
  if (checkoutBtn) checkoutBtn.disabled = false;
}

// Handle quantity changes and removals
function setupCartInteractions() {
  document.addEventListener('change', function(e) {
    if (e.target.classList.contains('cart-item-quantity')) {
      const id = e.target.dataset.id;
      const newQuantity = parseInt(e.target.value);
      
      const item = cart.find(item => item.id === id);
      if (item) {
        item.quantity = newQuantity;
        localStorage.setItem('cart', JSON.stringify(cart));
        displayCartItems();
        updateCartCount();
      }
    }
  });
  
  document.addEventListener('click', function(e) {
    if (e.target.classList.contains('remove-item')) {
      const id = e.target.dataset.id;
      cart = cart.filter(item => item.id !== id);
      localStorage.setItem('cart', JSON.stringify(cart));
      displayCartItems();
      updateCartCount();
    }
  });
}

// Handle reservation form submission
function setupReservationForm() {
  const form = document.querySelector('#reservationForm, .reservation-form');
  if (!form) return;
  
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form values
    const formData = new FormData(form);
    const reservation = {
      name: formData.get('name'),
      prenom: formData.get('prenom'),
      email: formData.get('email'),
      phone: formData.get('phone'),
      date: formData.get('date'),
      time: formData.get('time'),
      people: formData.get('people'),
      notes: formData.get('notes')
    };
    
    // In a real app, you would send this to a server
    console.log('Reservation submitted:', reservation);
    
    // Show confirmation in both English and French
    alert(`Thank you ${reservation.name}! Your reservation for ${reservation.people} people on ${reservation.date} at ${reservation.time} has been recorded.
           Merci ${reservation.prenom} ${reservation.name}! Votre réservation pour ${reservation.people} personnes le ${reservation.date} à ${reservation.time} a été enregistrée.`);
    
    // Reset form
    form.reset();
  });
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
  updateCartCount();
  setupAddToCartButtons();
  displayCartItems();
  setupCartInteractions();
  setupReservationForm();
});