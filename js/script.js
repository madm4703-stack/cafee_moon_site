/* =========================
   LOADER
========================= */

window.addEventListener("load", () => {
    const loader = document.getElementById("loader");
    setTimeout(() => loader.style.display = "none", 800);
});

/* =========================
   MOBILE MENU
========================= */

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });
}

/* =========================
   DARK MODE
========================= */

const themeBtn = document.getElementById("themeBtn");

let savedTheme = localStorage.getItem("theme");

if (savedTheme === "light") {
    document.body.classList.add("light-mode");
}

if (themeBtn) {
    themeBtn.addEventListener("click", () => {
        document.body.classList.toggle("light-mode");

        localStorage.setItem(
            "theme",
            document.body.classList.contains("light-mode")
                ? "light"
                : "dark"
        );
    });
}

/* =========================
   SEARCH MENU
========================= */

const searchInput = document.getElementById("searchInput");

if (searchInput) {
    searchInput.addEventListener("keyup", () => {
        const filter = searchInput.value.toLowerCase();

        document.querySelectorAll(".card").forEach(card => {
            const text = (card.innerText || "").toLowerCase();
            card.style.display = text.includes(filter) ? "block" : "none";
        });
    });
}

/* =========================
   CART SYSTEM (FIXED)
========================= */

let cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartCount = document.getElementById("cartCount");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const cartSidebar = document.getElementById("cartSidebar");
const cartIcon = document.getElementById("cartIcon");
const closeCart = document.getElementById("closeCart");

/* Open / Close Cart */
if (cartIcon) {
    cartIcon.addEventListener("click", () => {
        cartSidebar.classList.add("active");
    });
}

if (closeCart) {
    closeCart.addEventListener("click", () => {
        cartSidebar.classList.remove("active");
    });
}

/* Add To Cart */
document.querySelectorAll(".add-cart").forEach(btn => {
    btn.addEventListener("click", () => {

        const name = btn.dataset.name || "Item";
        const price = Number(btn.dataset.price || 0);

        cart.push({ name, price });

        saveCart();
    });
});

/* Save Cart */
function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
    renderCart();
}

/* Render Cart (FIXED SAFE VERSION) */
function renderCart() {

    if (!cartItems) return;

    cartItems.innerHTML = "";

    let total = 0;

    cart.forEach((item, index) => {

        if (!item) return;

        total += Number(item.price || 0);

        const div = document.createElement("div");
        div.classList.add("cart-item");

        div.innerHTML = `
            <span>${item.name ?? "Item"}</span>
            <div>
                $${item.price ?? 0}
                <button onclick="removeItem(${index})">❌</button>
            </div>
        `;

        cartItems.appendChild(div);
    });

    if (cartTotal) {
        cartTotal.textContent = total.toFixed(2);
    }

    if (cartCount) {
        cartCount.textContent = cart.length;
    }
}

/* Remove Item */
function removeItem(index) {
    cart.splice(index, 1);
    saveCart();
}

renderCart();

/* =========================
   CHECKOUT
========================= */

const checkoutBtn = document.querySelector(".checkout-btn");
const checkoutModal = document.getElementById("checkoutModal");
const closeCheckout = document.getElementById("closeCheckout");

if (checkoutBtn) {
    checkoutBtn.addEventListener("click", () => {

        if (cart.length === 0) {
            alert("Cart is empty!");
            return;
        }

        checkoutModal.style.display = "flex";
    });
}

if (closeCheckout) {
    closeCheckout.addEventListener("click", () => {
        checkoutModal.style.display = "none";
    });
}

/* Checkout form */
const checkoutForm = document.getElementById("checkoutForm");

if (checkoutForm) {
    checkoutForm.addEventListener("submit", (e) => {
        e.preventDefault();

        alert("Order placed successfully!");

        cart = [];
        saveCart();

        checkoutModal.style.display = "none";
        checkoutForm.reset();
    });
}

/* =========================
   RESERVATION
========================= */

const reservationForm = document.getElementById("reservationForm");

if (reservationForm) {
    reservationForm.addEventListener("submit", (e) => {
        e.preventDefault();

        alert("Table booked successfully!");
        reservationForm.reset();
    });
}

/* =========================
   NEWSLETTER
========================= */

const newsletterBtn = document.querySelector(".newsletter .btn");

if (newsletterBtn) {
    newsletterBtn.addEventListener("click", () => {
        alert("Thanks for subscribing!");
    });
}

/* =========================
   BACK TO TOP
========================= */

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {
    if (topBtn) {
        topBtn.style.display = window.scrollY > 300 ? "block" : "none";
    }
});

if (topBtn) {
    topBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}

