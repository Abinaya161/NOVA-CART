// =================================
// NOVA CART - PRODUCT DATABASE
// =================================

const products = [

    {
        id: 1,
        name: "Wireless Headphones",
        category: "Audio",
        price: 2499,
        oldPrice: 3499,
        rating: 4.8,
        discount: 29,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600"
    },

    {
        id: 2,
        name: "Smart Watch",
        category: "Wearables",
        price: 3299,
        oldPrice: 4299,
        rating: 4.7,
        discount: 23,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600"
    },

    {
        id: 3,
        name: "Bluetooth Speaker",
        category: "Audio",
        price: 1899,
        oldPrice: 2499,
        rating: 4.6,
        discount: 24,
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600"
    },

    {
        id: 4,
        name: "Digital Camera",
        category: "Computers",
        price: 5499,
        oldPrice: 6999,
        rating: 4.9,
        discount: 21,
        image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600"
    },

    {
        id: 5,
        name: "Gaming Controller",
        category: "Gaming",
        price: 2199,
        oldPrice: 2999,
        rating: 4.5,
        discount: 27,
        image: "https://images.unsplash.com/photo-1600080972464-8e5f35f63d08?w=600"
    },

    {
        id: 6,
        name: "Premium Laptop",
        category: "Computers",
        price: 45999,
        oldPrice: 52999,
        rating: 4.9,
        discount: 13,
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600"
    },

    {
        id: 7,
        name: "Smartphone",
        category: "Mobiles",
        price: 18999,
        oldPrice: 22999,
        rating: 4.8,
        discount: 17,
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600"
    },

    {
        id: 8,
        name: "Mechanical Keyboard",
        category: "Gaming",
        price: 1499,
        oldPrice: 1999,
        rating: 4.6,
        discount: 25,
        image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600"
    }

];


// =================================
// LOCAL STORAGE
// =================================

let cart = JSON.parse(localStorage.getItem("novaCart")) || [];

let wishlist = JSON.parse(localStorage.getItem("novaWishlist")) || [];

let selectedCategory = "All";
let showingWishlist = false;


// =================================
// PRICE FORMAT
// =================================

function formatPrice(price) {

    return "₹" + price.toLocaleString("en-IN");

}


// =================================
// DISPLAY PRODUCTS
// =================================

function displayProducts() {

    const grid = document.getElementById("productGrid");

    const search = document.getElementById("searchInput")
        .value.toLowerCase().trim();

    let filtered = products.filter(product => {

        const matchesCategory =
            selectedCategory === "All" ||
            product.category === selectedCategory;

        const matchesSearch =
            product.name.toLowerCase().includes(search) ||
            product.category.toLowerCase().includes(search);

        return matchesCategory && matchesSearch &&
            (!showingWishlist || wishlist.includes(product.id));

    });


    // SORT PRODUCTS

    const sort = document.getElementById("sortSelect").value;

    if (sort === "low") {
        filtered.sort((a, b) => a.price - b.price);
    }

    else if (sort === "high") {
        filtered.sort((a, b) => b.price - a.price);
    }

    else if (sort === "rating") {
        filtered.sort((a, b) => b.rating - a.rating);
    }


    document.getElementById("noProducts").style.display =
        filtered.length === 0 ? "block" : "none";


    grid.innerHTML = filtered.map(product => {

        const isWishlisted = wishlist.includes(product.id);

        return `

            <div class="product-card">

                <div class="product-image-wrap">

                    <img
                        src="${product.image}"
                        alt="${product.name}"
                        class="product-image"
                        onerror="this.src='https://placehold.co/600x400/EDF3F8/172A40?text=Product'"
                    >

                    <span class="discount-badge">
                        ${product.discount}% OFF
                    </span>

                    <button
                        class="wishlist-button ${isWishlisted ? "active" : ""}"
                        onclick="toggleWishlist(${product.id})"
                        aria-label="Add ${product.name} to wishlist"
                    >
                        ${isWishlisted ? "♥" : "♡"}
                    </button>

                </div>

                <div class="product-info">

                    <span class="product-category">
                        ${product.category}
                    </span>

                    <h3>${product.name}</h3>

                    <div class="rating">
                        ★★★★★
                        <span>${product.rating} / 5</span>
                    </div>

                    <div class="product-price">

                        <span class="current-price">
                            ${formatPrice(product.price)}
                        </span>

                        <span class="old-price">
                            ${formatPrice(product.oldPrice)}
                        </span>

                    </div>

                    <button
                        class="add-button"
                        onclick="addToCart(${product.id})"
                    >
                        + Add to Cart
                    </button>

                </div>

            </div>

        `;

    }).join("");

}


// =================================
// CATEGORY FILTER
// =================================

function filterCategory(category) {

    selectedCategory = category;

    document.querySelectorAll(".filter-btn").forEach(button => {

        button.classList.remove("active");

        const text = button.textContent.trim();

        if (
            (category === "All" && text === "All Products") ||
            text === category
        ) {
            button.classList.add("active");
        }

    });

    displayProducts();

    document.getElementById("products").scrollIntoView({
        behavior: "smooth"
    });

}


// =================================
// SEARCH AND SORT
// =================================

document.getElementById("searchInput")
    .addEventListener("input", displayProducts);

document.getElementById("sortSelect")
    .addEventListener("change", displayProducts);


// =================================
// WISHLIST
// =================================

function toggleWishlist(id) {

    if (wishlist.includes(id)) {

        wishlist = wishlist.filter(item => item !== id);

        showToast("Removed from wishlist");

    } else {

        wishlist.push(id);

        showToast("Added to wishlist ♥");

    }

    localStorage.setItem(
        "novaWishlist",
        JSON.stringify(wishlist)
    );

    updateWishlistCount();

    displayProducts();

}


function updateWishlistCount() {

    document.getElementById("wishlistCount")
        .textContent = wishlist.length;

}


function showWishlist() {
    document.getElementById("searchInput").value = "";
    filterCategory("All");
    showingWishlist = true;
    displayProducts();
}

// =================================
// ADD TO CART
// =================================

function addToCart(id) {

    const existing = cart.find(item => item.id === id);

    if (existing) {

        existing.quantity++;

    } else {

        cart.push({
            id: id,
            quantity: 1
        });

    }

    saveCart();

    showToast("Product added to your cart!");

}


// =================================
// CHANGE QUANTITY
// =================================

function changeQuantity(id, amount) {

    const item = cart.find(item => item.id === id);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {

        cart = cart.filter(item => item.id !== id);

    }

    saveCart();

}


// =================================
// SAVE CART
// =================================

function saveCart() {

    localStorage.setItem(
        "novaCart",
        JSON.stringify(cart)
    );

    updateCart();

}


// =================================
// UPDATE CART
// =================================

function updateCart() {

    const cartItems = document.getElementById("cartItems");

    let count = 0;

    let subtotal = 0;


    cart.forEach(item => {

        const product = products.find(p => p.id === item.id);

        if (!product) return;

        count += item.quantity;

        subtotal += product.price * item.quantity;

    });


    const delivery = subtotal === 0 || subtotal >= 2000 ? 0 : 99;

    const total = subtotal + delivery;


    document.getElementById("cartCount").textContent = count;

    document.getElementById("cartSubtotal").textContent =
        formatPrice(subtotal);

    document.getElementById("deliveryCharge").textContent =
        delivery === 0 ? "FREE" : formatPrice(delivery);

    document.getElementById("cartTotal").textContent =
        formatPrice(total);


    if (cart.length === 0) {

        cartItems.innerHTML = `

            <div class="empty-cart">

                <h3>Your cart is empty!</h3>

                <p>Discover something you love.</p>

            </div>

        `;

        return;

    }


    cartItems.innerHTML = cart.map(item => {

        const product = products.find(p => p.id === item.id);

        if (!product) return "";

        return `

            <div class="cart-item">

                <div>

                    <h4>${product.name}</h4>

                    <p>${formatPrice(product.price)}</p>

                </div>

                <div class="quantity-controls">

                    <button onclick="changeQuantity(${product.id}, -1)">
                        −
                    </button>

                    <span>${item.quantity}</span>

                    <button onclick="changeQuantity(${product.id}, 1)">
                        +
                    </button>

                </div>

            </div>

        `;

    }).join("");

}


// =================================
// OPEN AND CLOSE CART
// =================================

function toggleCart() {

    document.getElementById("cartPanel")
        .classList.toggle("active");

    document.getElementById("pageOverlay")
        .classList.toggle("active");

}


function closeCart() {

    document.getElementById("cartPanel")
        .classList.remove("active");

    document.getElementById("pageOverlay")
        .classList.remove("active");

}


// =================================
// CHECKOUT
// =================================

function openCheckout() {

    if (cart.length === 0) {

        showToast("Your cart is empty!");

        return;

    }

    closeCart();

    const details = document.getElementById("checkoutDetails");

    let subtotal = 0;

    details.innerHTML = cart.map(item => {

        const product = products.find(p => p.id === item.id);

        if (!product) return "";

        const itemTotal = product.price * item.quantity;

        subtotal += itemTotal;

        return `

            <div class="checkout-item">

                <span>
                    ${product.name} × ${item.quantity}
                </span>

                <strong>
                    ${formatPrice(itemTotal)}
                </strong>

            </div>

        `;

    }).join("");


    const delivery = subtotal === 0 || subtotal >= 2000 ? 0 : 99;

    document.getElementById("checkoutTotal").textContent =
        formatPrice(subtotal + delivery);


    document.getElementById("checkoutModal")
        .classList.add("active");

}


function closeCheckout() {

    document.getElementById("checkoutModal")
        .classList.remove("active");

}


// =================================
// PLACE DEMO ORDER
// =================================

document.getElementById("checkoutForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        if (cart.length === 0) return;

        const customerName =
            document.getElementById("customerName").value.trim();

        if (!customerName) return;

        showToast("Thank you, " + customerName + "! Order confirmed.");

        cart = [];

        saveCart();

        closeCheckout();

        this.reset();

    });


// =================================
// TOAST NOTIFICATIONS
// =================================

let toastTimer;

function showToast(message) {

    const toast = document.getElementById("toast");

    toast.textContent = message;

    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {

        toast.classList.remove("show");

    }, 2500);

}


// =================================
// CLOSE MODAL ON OUTSIDE CLICK
// =================================

document.getElementById("checkoutModal")
    .addEventListener("click", function(event) {

        if (event.target === this) {

            closeCheckout();

        }

    });


// =================================
// INITIALIZE APP
// =================================

displayProducts();

updateCart();

updateWishlistCount();