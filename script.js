// =========================
// MOBILE NAVIGATION
// =========================

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });
}

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });
});


// =========================
// SHOPPING CART
// =========================

const cartButton = document.querySelector(".cart-btn");
const cartPanel = document.querySelector(".cart-panel");
const cartOverlay = document.querySelector(".cart-overlay");
const closeCart = document.querySelector(".close-cart");

const cartItemsContainer = document.querySelector(".cart-items");
const cartCount = document.querySelector(".cart-count");
const cartTotal = document.querySelector(".cart-total strong");

const addCartButtons = document.querySelectorAll(".add-cart-btn");


// Cart data
let cart = [];


// =========================
// OPEN CART
// =========================

function openCart() {
    cartPanel.classList.add("active");
    cartOverlay.classList.add("active");
}


// =========================
// CLOSE CART
// =========================

function closeCartPanel() {
    cartPanel.classList.remove("active");
    cartOverlay.classList.remove("active");
}


cartButton.addEventListener("click", openCart);

closeCart.addEventListener("click", closeCartPanel);

cartOverlay.addEventListener("click", closeCartPanel);


// =========================
// ADD PRODUCT TO CART
// =========================

addCartButtons.forEach(button => {

    button.addEventListener("click", () => {

        const name = button.dataset.name;
        const price = Number(button.dataset.price);

        const existingProduct = cart.find(
            product => product.name === name
        );

        if (existingProduct) {

            existingProduct.quantity++;

        } else {

            cart.push({
                name: name,
                price: price,
                quantity: 1
            });

        }

        updateCart();

        openCart();

    });

});


// =========================
// UPDATE CART
// =========================

function updateCart() {

    cartItemsContainer.innerHTML = "";

    if (cart.length === 0) {

        cartItemsContainer.innerHTML = `
            <p class="empty-cart">
                Your cart is empty.
            </p>
        `;

    } else {

        cart.forEach((product, index) => {

            const cartItem = document.createElement("div");

            cartItem.className = "cart-item";

            cartItem.innerHTML = `

                <div class="cart-item-info">

                    <h3>${product.name}</h3>

                    <p>
                        ₦${product.price.toLocaleString()}
                    </p>

                </div>


                <div class="cart-item-actions">

                    <button
                        class="quantity-btn decrease"
                        data-index="${index}">
                        −
                    </button>

                    <span>
                        ${product.quantity}
                    </span>

                    <button
                        class="quantity-btn increase"
                        data-index="${index}">
                        +
                    </button>

                    <button
                        class="remove-btn"
                        data-index="${index}">
                        Remove
                    </button>

                </div>

            `;

            cartItemsContainer.appendChild(cartItem);

        });

    }

    updateCartCount();

    updateCartTotal();

    addCartFunctionality();

}


// =========================
// CART COUNT
// =========================

function updateCartCount() {

    const totalQuantity = cart.reduce(
        (total, product) => total + product.quantity,
        0
    );

    cartCount.textContent = totalQuantity;

}


// =========================
// CART TOTAL
// =========================

function updateCartTotal() {

    const total = cart.reduce(
        (sum, product) =>
            sum + product.price * product.quantity,
        0
    );

    cartTotal.textContent =
        `₦${total.toLocaleString()}`;

}


// =========================
// QUANTITY + REMOVE BUTTONS
// =========================

function addCartFunctionality() {

    document.querySelectorAll(".increase").forEach(button => {

        button.addEventListener("click", () => {

            const index = Number(button.dataset.index);

            cart[index].quantity++;

            updateCart();

        });

    });


    document.querySelectorAll(".decrease").forEach(button => {

        button.addEventListener("click", () => {

            const index = Number(button.dataset.index);

            if (cart[index].quantity > 1) {

                cart[index].quantity--;

            } else {

                cart.splice(index, 1);

            }

            updateCart();

        });

    });


    document.querySelectorAll(".remove-btn").forEach(button => {

        button.addEventListener("click", () => {

            const index = Number(button.dataset.index);

            cart.splice(index, 1);

            updateCart();

        });

    });

}


// =========================
// CONTACT FORM
// =========================

const contactForm = document.querySelector(".contact-form");

if (contactForm) {

    contactForm.addEventListener("submit", event => {

        event.preventDefault();

        alert(
            "Thank you for contacting ShopNova!"
        );

        contactForm.reset();

    });

}


// =========================
// SCROLL ANIMATION
// =========================

const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver(

    entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

            }

        });

    },

    {
        threshold: 0.15
    }

);


sections.forEach(section => {

    observer.observe(section);

});
