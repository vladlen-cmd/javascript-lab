let cart = [];
const TAX_RATE = 0.05;
let discountApplied = false;
let discountAmount = 0;
const COUPON_CODE = "SAVE100";
const COUPON_DISCOUNT = 100;

function addToCart(productName, price) {
    const qtyInput = document.getElementById(`${productName}-qty`);
    const quantity = parseInt(qtyInput.value);
    
    if (quantity <= 0) {
        alert('Please select a quantity greater than 0');
        return;
    }

    const existingItem = cart.find(item => item.name === productName);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            name: productName,
            price: price,
            quantity: quantity
        });
    }
  
    qtyInput.value = 0;
    
    updateCartDisplay();
    calculateBill();
}

function removeFromCart(productName) {
    cart = cart.filter(item => item.name !== productName);
    updateCartDisplay();
    calculateBill();
}

function updateCartDisplay() {
    const cartItemsDiv = document.getElementById('cart-items');
    
    if (cart.length === 0) {
        cartItemsDiv.innerHTML = '<p>Your cart is empty</p>';
        return;
    }
    
    let cartHTML = '';
    cart.forEach(item => {
        const itemTotal = (item.price * item.quantity).toFixed(2);
        cartHTML += `
            <div class="cart-item">
                <span>${item.name} x${item.quantity}</span>
                <span>₹${itemTotal}</span>
                <button onclick="removeFromCart('${item.name}')" style="background: #f44336; color: white; border: none; padding: 0.25rem 0.5rem; border-radius: 4px; cursor: pointer;">Remove</button>
            </div>
        `;
    });
    
    cartItemsDiv.innerHTML = cartHTML;
}

function calculateBill() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const discountedSubtotal = Math.max(0, subtotal - discountAmount);
    const tax = discountedSubtotal * TAX_RATE;
    const total = discountedSubtotal + tax;
    
    document.getElementById('subtotal').textContent = subtotal.toFixed(2);
    document.getElementById('discount').textContent = discountAmount.toFixed(2);
    document.getElementById('tax').textContent = tax.toFixed(2);
    document.getElementById('total').textContent = total.toFixed(2);
    
    const discountLine = document.getElementById('discount-line');
    if (discountApplied && discountAmount > 0) {
        discountLine.style.display = 'flex';
    } else {
        discountLine.style.display = 'none';
    }
}

function applyCoupon() {
    const couponInput = document.getElementById('coupon-code');
    const couponMessage = document.getElementById('coupon-message');
    const enteredCode = couponInput.value.trim().toUpperCase();
    
    if (cart.length === 0) {
        couponMessage.textContent = 'Please add items to cart before applying coupon';
        couponMessage.style.color = 'red';
        return;
    }
    
    if (discountApplied) {
        couponMessage.textContent = 'Coupon already applied';
        couponMessage.style.color = 'orange';
        return;
    }
    
    if (enteredCode === COUPON_CODE) {
        discountApplied = true;
        discountAmount = COUPON_DISCOUNT;
        couponMessage.textContent = 'Coupon applied! ₹100 discount added';
        couponMessage.style.color = 'green';
        couponInput.disabled = true;
        calculateBill();
    } else {
        couponMessage.textContent = 'Invalid coupon code';
        couponMessage.style.color = 'red';
    }
}

function clearCart() {
    cart = [];
    discountApplied = false;
    discountAmount = 0;
    document.getElementById('coupon-code').disabled = false;
    document.getElementById('coupon-code').value = '';
    document.getElementById('coupon-message').textContent = '';
    updateCartDisplay();
    calculateBill();
}

function checkout() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    
    const total = document.getElementById('total').textContent;
    let message = `Thank you for your purchase! Total: ₹${total}`;
    if (discountApplied) {
        message += `\n(₹${discountAmount} discount applied!)`;
    }
    alert(message);
    clearCart();
}

updateCartDisplay();
calculateBill();