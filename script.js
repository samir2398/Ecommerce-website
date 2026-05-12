
let cartCount = 0;
let total = 0;

function addToCart(price) {
    cartCount++;
    total += price;
    updateCartDisplay();
}

function removeFromCart(price) {
    if (cartCount > 0) {
        cartCount--;
        total -= price;
        if (total < 0) total = 0;
        updateCartDisplay();
    }
}

function updateCartDisplay() {
    document.getElementById("cart-count").innerText = cartCount;
    document.getElementById("total").innerText = total;
}

    