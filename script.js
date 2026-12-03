// SKYLA FOOD MART WEBSITE

// IMPORTANT: Replace this with Skyla Food Mart's WhatsApp number.
// Use international format without +, spaces or leading zero.
// Example for Nigeria: 2348012345678

const WHATSAPP_NUMBER = "2348012345678";

const products = [
    {
        id: 1,
        name: "Premium Rice",
        category: "Grains & Staples",
        price: 85000,
        image:
            "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=500&q=80",
        tag: "Popular",
    },
    {
        id: 2,
        name: "Soft Drinks",
        category: "Packaged Foods & Groceries",
        price: 3500,
        image:
            "https://images.unsplash.com/photo-1543255006-d6395b6f1171?auto=format&fit=crop&w=500&q=80",
        tag: "Refreshment",
    },
    {
        id: 3,
        name: "Chicken",
        category: "Protein",
        price: 18000,
        image: "images/chicken.jpg",
        tag: "Protein",
    },

    {
        id: 4,
        name: "Beans",
        category: "Grains & Staples",
        price: 6000,
        image: "images/beans.jpg",
        tag: "Foodstuff",
    },

    {
        id: 5,
        name: "Packaged Water",
        category: "Packaged Foods & Groceries",
        price: 700,
        image:
            "https://images.unsplash.com/photo-1564419320461-6870880221ad?auto=format&fit=crop&w=500&q=80",
        tag: "Daily Use",
    },

    {
        id: 6,
        name: "Fresh Fish",
        category: "Protein",
        price: 5000,
        unit: "Per kg",
        image: "images/fish.jpg",
        tag: "Fresh"
    },
    {
        id: 7,
        name: "Beef",
        category: "Protein",
        price: 5000,
        unit: "Per kg",
        image: "images/beef.jpg",
        tag: "Fresh"
    },
    {
        id: 8,
        name: "Prawns",
        category: "Protein",
        price: 5000,
        unit: "Per kg",
        image: "images/prawns.jpg",
        tag: "Seafood"
    },
    {
        id: 9,
        name: "Periwinkle",
        category: "Protein",
        price: 5000,
        unit: "Per kg",
        image: "images/periwinkle.jpg",
        tag: "Seafood"
    },
    {
        id: 10,
        name: "Crayfish",
        category: "Protein",
        price: 5000,
        unit: "Per kg",
        image: "images/crayfish.jpg",
        tag: "Seafood"
    },
    {
        id: 11,
        name: "Snails",
        category: "Protein",
        price: 5000,
        unit: "Per kg",
        image: "images/snails.jpg",
        tag: "Fresh"
    },
    {
        id: 12,
        name: "Plantain",
        category: "Grains & Staples",
        price: 5000,
        unit: "Per bunch",
        image: "images/plantain.jpg",
        tag: "Fresh"
    },
    {
        id: 13,
        name: "Sweet Potato",
        category: "Grains & Staples",
        price: 5000,
        unit: "Per kg",
        image: "images/sweet-potato.jpg",
        tag: "Fresh"
    },
    {
        id: 14,
        name: "Irish Potato",
        category: "Grains & Staples",
        price: 5000,
        unit: "Per kg",
        image: "images/irish-potato.jpg",
        tag: "Fresh"
    },
    {
        id: 15,
        name: "Cocoyam",
        category: "Grains & Staples",
        price: 5000,
        unit: "Per kg",
        image: "images/cocoyam.jpg",
        tag: "Fresh"
    },
    {
        id: 16,
        name: "Yam",
        category: "Grains & Staples",
        price: 5000,
        Unit: "A tuber",
        image: "images/yam.jpg",
        tag: "Fresh"
    },
    {
        id: 17,
        name: "garri",
        category: "Grains & Staples",
        price: 5000,
        Unit: "A cup",
        image: "images/garri.jpg",
        tag: "dry"
    },


    {
        id: 18,
        name: "Afang",
        category: "Vegetables & Fresh Produce",
        price: 5000,
        unit: "Per bunch",
        image: "images/afang.jpg",
        tag: "Fresh"
    },
    {
        id: 19,
        name: "Editan",
        category: "Vegetables & Fresh Produce",
        price: 5000,
        unit: "Per bunch",
        image: "images/editan.jpg",
        tag: "Fresh"
    },
    {
        id: 20,
        name: "Atama",
        category: "Vegetables & Fresh Produce",
        price: 5000,
        unit: "Per bunch",
        image: "images/atama.jpg",
        tag: "Fresh"
    },
    {
        id: 21,
        name: "Waterleaf",
        category: "Vegetables & Fresh Produce",
        price: 5000,
        unit: "Per bunch",
        image: "images/waterleaf.jpg",
        tag: "Fresh"
    },

    {
        id: 22,
        name: "Tomatoes",
        category: "Vegetables & Fresh Produce",
        price: 5000,
        unit: "Per basket",
        image: "images/tomatoes.jpg",
        tag: "Fresh"
    },
    {
        id: 23,
        name: "Fresh Pepper",
        category: "Vegetables & Fresh Produce",
        price: 5000,
        unit: "Per measure",
        image: "images/fresh-pepper.jpg",
        tag: "Fresh"
    },
    {
        id: 24,
        name: "Bale Pepper",
        category: "Vegetables & Fresh Produce",
        price: 5000,
        unit: "Per kg",
        image: "images/bale-pepper.jpg",
        tag: "Fresh"
    },
    {
        id: 25,
        name: "Onions",
        category: "Vegetables & Fresh Produce",
        price: 5000,
        unit: "Per measure",
        image: "images/onions.jpg",
        tag: "Fresh"
    },
    {
        id: 26,
        name: "Cabbage",
        category: "Vegetables & Fresh Produce",
        price: 5000,
        unit: "Per head",
        image: "images/cabbage.jpg",
        tag: "Fresh"
    },
    {
        id: 27,
        name: "Lettuce",
        category: "Vegetables & Fresh Produce",
        price: 5000,
        unit: "Per head",
        image: "images/lettuce.jpg",
        tag: "Fresh"
    },
    {
        id: 28,
        name: "Ugu (Pumpkin Leaves)",
        category: "Vegetables & Fresh Produce",
        price: 5000,
        unit: "Per bunch",
        image: "images/ugu.jpg",
        tag: "Fresh"
    },
    {
        id: 29,
        name: "Okra",
        category: "Vegetables & Fresh Produce",
        price: 5000,
        unit: "Per measure",
        image: "images/okra.jpg",
        tag: "Fresh"
    },
    {
        id: 30,
        name: "Bitter Leaf",
        category: "Vegetables & Fresh Produce",
        price: 5000,
        unit: "Per bunch",
        image: "images/bitter-leaf.jpg",
        tag: "Fresh"
    },
    {
        id: 31,
        name: "Palm Oil",
        category: "Oils & Condiments",
        price: 5000,
        unit: "Per bottle",
        image: "images/palm-oil.jpg",
        tag: "Cooking Oil"
    },
    {
        id: 32,
        name: "Vegetable Oil",
        category: "Oils & Condiments",
        price: 5000,
        unit: "Per bottle",
        image: "images/vegetable-oil.jpg",
        tag: "Cooking Oil"
    },
    {
        id: 33,
        name: "Salt",
        category: "Oils & Condiments",
        price: 5000,
        unit: "Per pack",
        image: "images/salt.jpg",
        tag: "Seasoning"
    },
    {
        id: 34,
        name: "Seasoning Cubes",
        category: "Oils & Condiments",
        price: 5000,
        unit: "Per pack",
        image: "images/seasoning-cubes.jpg",
        tag: "Seasoning"
    },
    {
        id: 35,
        name: "Curry Powder",
        category: "Oils & Condiments",
        price: 5000,
        unit: "Per pack",
        image: "images/curry.jpg",
        tag: "Spice"
    },
    {
        id: 36,
        name: "Thyme",
        category: "Oils & Condiments",
        price: 5000,
        unit: "Per pack",
        image: "images/thyme.jpg",
        tag: "Spice"
    },
    {
        id: 37,
        name: "Ginger",
        category: "Oils & Condiments",
        price: 5000,
        unit: "Per pack",
        image: "images/ginger.jpg",
        tag: "Spice"
    },
    {
        id: 38,
        name: "Garlic",
        category: "Oils & Condiments",
        price: 5000,
        unit: "Per pack",
        image: "images/garlic.jpg",
        tag: "Spice"
    },
    {
        id: 39,
        name: "Tomato Paste",
        category: "Oils & Condiments",
        price: 5000,
        unit: "Per tin",
        image: "images/tomato-paste.jpg",
        tag: "Cooking"
    },

    {
        id: 40,
        name: "Spaghetti",
        category: "Packaged Foods & Groceries",
        price: 5000,
        unit: "Per pack",
        image: "images/spaghetti.jpg",
        tag: "Groceries"
    },
    {
        id: 41,
        name: "Macaroni",
        category: "Packaged Foods & Groceries",
        price: 5000,
        unit: "Per pack",
        image: "images/macaroni.jpg",
        tag: "Groceries"
    },
    {
        id: 42,
        name: "Instant Noodles",
        category: "Packaged Foods & Groceries",
        price: 5000,
        unit: "Per pack",
        image: "images/noodles.jpg",
        tag: "Groceries"
    },
    {
        id: 43,
        name: "Bread",
        category: "Packaged Foods & Groceries",
        price: 5000,
        unit: "Per loaf",
        image: "images/bread.jpg",
        tag: "Bakery"
    },
    {
        id: 44,
        name: "Milk",
        category: "Packaged Foods & Groceries",
        price: 5000,
        unit: "Per tin",
        image: "images/milk.jpg",
        tag: "Groceries"
    },
    {
        id: 45,
        name: "Sugar",
        category: "Packaged Foods & Groceries",
        price: 5000,
        unit: "Per pack",
        image: "images/sugar.jpg",
        tag: "Groceries"
    },
    {
        id: 46,
        name: "Biscuits",
        category: "Packaged Foods & Groceries",
        price: 5000,
        unit: "Per pack",
        image: "images/biscuits.jpg",
        tag: "Snacks"
    },
    {
        id: 47,
        name: "Cornflakes",
        category: "Packaged Foods & Groceries",
        price: 5000,
        unit: "Per pack",
        image: "images/cornflakes.jpg",
        tag: "Breakfast"
    },
    {
        id: 48,
        name: "Sardines",
        category: "Packaged Foods & Groceries",
        price: 5000,
        unit: "Per tin",
        image: "images/sardines.jpg",
        tag: "Groceries"
    },
    {
        id: 49,
        name: "Tea",
        category: "Packaged Foods & Groceries",
        price: 5000,
        unit: "Per pack",
        image: "images/tea.jpg",
        tag: "Breakfast"
    },
    {
        id: 50,
        name: "Flour",
        category: "Packaged Foods & Groceries",
        price: 5000,
        unit: "Per pack",
        image: "images/flour.jpg",
        tag: "Groceries"
    },





];

let cart = [];
let activeFilter = "All";

const productGrid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const cartDrawer = document.getElementById("cartDrawer");
const cartBackdrop = document.getElementById("cartBackdrop");
const cartItemsContainer = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");

// Format prices in Nigerian Naira
function formatPrice(price) {
    return "₦" + price.toLocaleString("en-NG");
}

// DISPLAY PRODUCTS
function renderProducts() {
    const searchTerm = searchInput.value.toLowerCase().trim();

    const filteredProducts = products.filter((product) => {
        const matchesCategory =
            activeFilter === "All" || product.category === activeFilter;

        const matchesSearch =
            product.name.toLowerCase().includes(searchTerm) ||
            product.category.toLowerCase().includes(searchTerm);

        return matchesCategory && matchesSearch;
    });

    productGrid.innerHTML = "";

    if (filteredProducts.length === 0) {
        productGrid.innerHTML = `<div class="empty-products">No products found. Try another search.</div>`;
        return;
    }

    filteredProducts.forEach((product) => {
        const card = document.createElement("div");
        card.className = "product-card";

        card.innerHTML = `
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
                <span class="product-tag">${product.tag}</span>
            </div>

            <div class="product-info">
                <h3>${product.name}</h3>
                <p class="product-category">${product.category}</p>

                <div class="product-bottom">
                    <span class="product-price">${formatPrice(product.price)}</span>
                    <button class="add-cart" data-id="${product.id}" aria-label="Add ${product.name} to cart">+</button>
                </div>
            </div>
        `;

        productGrid.appendChild(card);
    });
}

// ADD TO CART
productGrid.addEventListener("click", function (event) {
    const button = event.target.closest(".add-cart");

    if (!button) return;

    const id = Number(button.dataset.id);
    addToCart(id);
});

function addToCart(id) {
    const product = products.find((p) => p.id === id);

    if (!product) return;

    const existingItem = cart.find((item) => item.id === id);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1,
        });
    }

    renderCart();

    // Open cart after adding
    openCart();
}

// RENDER CART
function renderCart() {
    cartItemsContainer.innerHTML = "";

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = "<p>Your cart is empty. Start shopping!</p>";
    }

    cart.forEach((item) => {
        const cartItem = document.createElement("div");
        cartItem.className = "cart-item";

        cartItem.innerHTML = `
            <div>
                <h4>${item.name}</h4>
                <p>${formatPrice(item.price)}</p>

                <div class="cart-item-actions">
                    <button data-action="decrease" data-id="${item.id}">−</button>
                    <span>${item.quantity}</span>
                    <button data-action="increase" data-id="${item.id}">+</button>
                    <button class="remove" data-action="remove" data-id="${item.id}">Remove</button>
                </div>
            </div>
        `;

        cartItemsContainer.appendChild(cartItem);
    });

    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

    const totalPrice = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0,
    );

    cartCount.textContent = totalItems;
    cartTotal.textContent = formatPrice(totalPrice);
}

// CART ITEM ACTIONS
cartItemsContainer.addEventListener("click", function (event) {
    const button = event.target.closest("button[data-action]");

    if (!button) return;

    const id = Number(button.dataset.id);
    const action = button.dataset.action;
    const item = cart.find((p) => p.id === id);

    if (!item) return;

    if (action === "increase") {
        item.quantity++;
    }

    if (action === "decrease") {
        item.quantity--;

        if (item.quantity <= 0) {
            cart = cart.filter((p) => p.id !== id);
        }
    }

    if (action === "remove") {
        cart = cart.filter((p) => p.id !== id);
    }

    renderCart();
});

// OPEN CART
function openCart() {
    cartDrawer.classList.add("open");
    cartBackdrop.classList.add("open");
}

function closeCart() {
    cartDrawer.classList.remove("open");
    cartBackdrop.classList.remove("open");
}

document.getElementById("cartButton").addEventListener("click", openCart);
document.getElementById("closeCart").addEventListener("click", closeCart);
cartBackdrop.addEventListener("click", closeCart);

// SEARCH
document
    .getElementById("searchButton")
    .addEventListener("click", renderProducts);

searchInput.addEventListener("input", renderProducts);

searchInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        renderProducts();
    }
});

// CATEGORY FILTERS
document
    .getElementById("filterButtons")
    .addEventListener("click", function (event) {
        const button = event.target.closest(".filter-btn");

        if (!button) return;

        activeFilter = button.dataset.filter;

        document.querySelectorAll(".filter-btn").forEach((btn) => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        renderProducts();
    });

// CATEGORY CARD FILTERS
document.querySelectorAll(".category-card").forEach((card) => {
    card.addEventListener("click", function () {
        activeFilter = this.dataset.category;

        document.querySelectorAll(".filter-btn").forEach((btn) => {
            btn.classList.remove("active");
        });

        const matchingButton = document.querySelector(
            `.filter-btn[data-filter="${activeFilter}"]`,
        );

        if (matchingButton) {
            matchingButton.classList.add("active");
        }

        renderProducts();
    });
});

// CATEGORY CARDS
document.querySelectorAll(".category-card").forEach((card) => {
    card.addEventListener("click", function () {
        const category = card.dataset.category;

        activeFilter = category;

        document.querySelectorAll(".filter-btn").forEach((btn) => {
            btn.classList.toggle("active", btn.dataset.filter === category);
        });

        renderProducts();
    });
});

// WHATSAPP CONTACT
function openWhatsApp(message) {
    if (WHATSAPP_NUMBER === "+2348112001204") {
        alert(
            "Please replace the demo WhatsApp number in script.js with Skyla Food Mart's actual WhatsApp number.",
        );
        return;
    }

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank");
}

document
    .getElementById("contactWhatsApp")
    .addEventListener("click", function (event) {
        event.preventDefault();
        openWhatsApp("Hello Skyla Food Mart, I would like to make an enquiry.");
    });

document
    .getElementById("footerWhatsApp")
    .addEventListener("click", function (event) {
        event.preventDefault();
        openWhatsApp("Hello Skyla Food Mart, I would like to make an enquiry.");
    });

// CHECKOUT
document
    .getElementById("checkoutButton")
    .addEventListener("click", function () {
        if (cart.length === 0) {
            alert("Your cart is empty. Please add products first.");
            return;
        }

        let message = "Hello Skyla Food Mart! I would like to place an order:\n\n";

        cart.forEach((item) => {
            message += `${item.name} x ${item.quantity} - ${formatPrice(item.price * item.quantity)}\n`;
        });

        const total = cart.reduce(
            (sum, item) => sum + item.price * item.quantity,
            0,
        );

        message += `\nTotal: ${formatPrice(total)}`;
        message += "\n\nPlease confirm availability and delivery details.";

        openWhatsApp(message);
    });

// INITIALIZE
renderProducts();
renderCart();
