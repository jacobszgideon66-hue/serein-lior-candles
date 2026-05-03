/**
 * Available fragrance options for products
 * @type {string[]}
 */
const fragrances = [
    "Vanilla", "Jasmine", "Lavender", "Neroli", "Gardenia", 
    "Rose", "Amber", "Lemongrass", "Sage", "Cedarwood", "Citronela", "Peach"
];

/**
 * Product catalog with pricing and image references
 * @type {Array<{id: number, name: string, price: number, image: string}>}
 */
const products = [
    { id: 1, name: "Ribbed U-Arch Set", price: 450, image: "images/tpc1.jpg" },
    { id: 2, name: "Floral Relief Pillar", price: 380, image: "images/tpic2.jpeg" },
    { id: 3, name: "Classic Fluted Tower", price: 320, image: "images/tpic3.jpeg" },
    { id: 4, name: "Petal-Soft Rose Bear", price: 550, image: "images/tpic4.jpeg" },
    { id: 5, name: "Sculpted Floral Bloom", price: 420, image: "images/tpic5.jpeg" },
    { id: 6, name: "Harmonious Pink Collection", price: 850, image: "images/tpic6.jpeg" },
    { id: 7, name: "Spiral Twist Duo", price: 290, image: "images/tpic7.jpeg" },
    { id: 8, name: "Baroque Ornate Pillar", price: 480, image: "images/tpic8.jpeg" }
];

/**
 * Shopping cart storage
 * @type {Array<{id: number, name: string, price: number, image: string, selectedFragrance: string, cartId: number}>}
 */
let cart = [];

/**
 * Renders all products to the product grid with fragrance selection dropdowns
 * @function displayProducts
 * @returns {void}
 */
function displayProducts() {
    const grid = document.getElementById('product-grid');
    if (!grid) {
        console.error('Product grid element not found');
        return;
    }

    grid.innerHTML = products.map(product => `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}" onerror="this.src='https://via.placeholder.com/320x400?text=Image+Not+Found'">
            <h3>${product.name}</h3>
            
            <div class="fragrance-selector-wrap">
                <select class="fragrance-select" id="select-${product.id}">
                    <option value="" disabled selected>Select Fragrance</option>
                    ${fragrances.map(f => `<option value="${f}">${f}</option>`).join('')}
                </select>
            </div>

            <span class="price">R${product.price.toFixed(2)}</span>
            <button class="btn-primary-lg" onclick="addToCart(${product.id})">
                Add to Selection
            </button>
        </div>
    `).join('');
}

/**
 * Adds a product with selected fragrance to the shopping cart
 * @function addToCart
 * @param {number} productId - The ID of the product to add
 * @returns {void}
 */
function addToCart(productId) {
    const selectElement = document.getElementById(`select-${productId}`);
    const selectedFragrance = selectElement.value;

    if (!selectedFragrance) {
        const productName = products.find(p => p.id === productId)?.name || "product";
        alert(`Please choose a fragrance for your ${productName}`);
        return;
    }

    const product = products.find(p => p.id === productId);
    const cartItem = { ...product, selectedFragrance, cartId: Date.now() };

    cart.push(cartItem);
    updateCartUI();
    toggleCart(true);
}

/**
 * Updates cart UI with current items and total price
 * @function updateCartUI
 * @returns {void}
 */
function updateCartUI() {
    const list = document.getElementById('cart-items-list');
    const count = document.getElementById('cart-count');
    const totalDisplay = document.getElementById('cart-total-price');

    if (!list || !count || !totalDisplay) {
        console.error('Cart UI elements not found');
        return;
    }

    count.innerText = cart.length;
    list.innerHTML = cart.map((item, index) => `
        <div style="border-bottom: 1px solid #eee; padding: 10px 0; display: flex; justify-content: space-between; align-items: center;">
            <div>
                <strong>${item.name}</strong><br>
                <small>Scent: ${item.selectedFragrance}</small>
            </div>
            <span>R${item.price.toFixed(2)}</span>
            <button onclick="removeFromCart(${index})" style="background:none; border:none; color:red; cursor:pointer; font-size:1.2em;">&times;</button>
        </div>
    `).join('');

    const total = cart.reduce((sum, item) => sum + item.price, 0);
    totalDisplay.innerText = `R${total.toFixed(2)}`;
}

/**
 * Removes an item from the shopping cart by index
 * @function removeFromCart
 * @param {number} index - The index of the item to remove
 * @returns {void}
 */
function removeFromCart(index) {
    if (index >= 0 && index < cart.length) {
        cart.splice(index, 1);
        updateCartUI();
    }
}

/**
 * Toggles the visibility of the shopping cart sidebar
 * @function toggleCart
 * @param {boolean} [open] - Force open (true) or closed (false). Omit to toggle.
 * @returns {void}
 */
function toggleCart(open) {
    const sidebar = document.getElementById('cart-sidebar');
    if (!sidebar) {
        console.error('Cart sidebar element not found');
        return;
    }

    if (open === true) {
        sidebar.classList.add('active');
    } else if (open === false) {
        sidebar.classList.remove('active');
    } else {
        sidebar.classList.toggle('active');
    }
}

/**
 * Opens the checkout modal
 * @function openCheckout
 * @returns {void}
 */
function openCheckout() {
    if (cart.length === 0) {
        alert("Select a candle first!");
        return;
    }
    const modal = document.getElementById('checkout-modal');
    if (modal) {
        modal.style.display = 'flex';
    }
}

/**
 * Closes the checkout modal
 * @function closeCheckout
 * @returns {void}
 */
function closeCheckout() {
    const modal = document.getElementById('checkout-modal');
    if (modal) {
        modal.style.display = 'none';
    }
}

// Initialize products on page load
window.addEventListener('DOMContentLoaded', () => {
    displayProducts();
});
