const products = {
    "1": { name: "Multo", price: 150 },
    "2": { name: "Birds", price: 180 },
    "3": { name: "Octobibi", price: 200 },
    "4": { name: "Baby ku", price: 220 },
    "5": { name: "Dinogour", price: 250 },
    "6": { name: "Rose", price: 280 },
    "7": { name: "bibi ko", price: 300 },
    "8": { name: "Harmony", price: 350 },
    "9": { name: "Bookmark Daisy", price: 380 },
    "10": { name: "Mat", price: 400 }
};

const cart = new Map();
const cartItems = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const cartTotal = document.getElementById("cart-total");
const checkoutForm = document.getElementById("checkout-form");
const checkoutMessage = document.getElementById("checkout-message");
const menuToggle = document.getElementById("menu-toggle");
const navbar = document.getElementById("navbar");

if (menuToggle && navbar) {
    menuToggle.addEventListener("click", () => {
        const isOpen = navbar.classList.toggle("active");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    });

    navbar.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            navbar.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation");
        });
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 768) {
            navbar.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation");
        }
    });
}

function formatPrice(price) {
    return `Php ${price.toLocaleString("en-PH")}`;
}

document.querySelectorAll(".pro").forEach((card) => {
    const imagePath = card.querySelector("img").getAttribute("src");
    const match = imagePath.match(/(\d+)\.png$/);

    if (!match || !products[match[1]]) {
        throw new Error(`No product details found for image: ${imagePath}`);
    }

    const productId = match[1];
    const product = products[productId];
    card.querySelector(".des h5").textContent = product.name;
    card.querySelector(".des h4").textContent = formatPrice(product.price);

    const addButton = card.querySelector("a");
    addButton.href = "#cart";
    addButton.setAttribute("aria-label", `Add ${product.name} to cart`);
    addButton.title = `Add ${product.name} to cart`;
    addButton.addEventListener("click", (event) => {
        event.preventDefault();
        cart.set(productId, (cart.get(productId) || 0) + 1);
        checkoutMessage.textContent = "";
        renderCart();
    });
});

function renderCart() {
    cartItems.replaceChildren();
    let total = 0;
    let itemCount = 0;

    cart.forEach((quantity, productId) => {
        const product = products[productId];
        const itemTotal = product.price * quantity;
        total += itemTotal;
        itemCount += quantity;

        const row = document.createElement("div");
        row.className = "cart-item";

        const image = document.createElement("img");
        image.className = "cart-item-image";
        image.src = `Image/product/${productId}.png`;
        image.alt = product.name;
        row.appendChild(image);

        const details = document.createElement("div");
        details.className = "cart-item-details";

        const name = document.createElement("strong");
        name.textContent = product.name;
        details.appendChild(name);

        const description = document.createElement("p");
        description.textContent =
            `Price: ${formatPrice(product.price)} · Quantity: ${quantity} · Subtotal: ${formatPrice(itemTotal)}`;
        details.appendChild(description);
        row.appendChild(details);

        [
            { action: "decrease", label: `Remove one ${product.name}`, text: "−" },
            { action: "increase", label: `Add one ${product.name}`, text: "+" },
            { action: "remove", label: `Remove ${product.name}`, text: "Remove" }
        ].forEach((control) => {
            const button = document.createElement("button");
            button.type = "button";
            button.dataset.action = control.action;
            button.dataset.productId = productId;
            button.setAttribute("aria-label", control.label);
            button.textContent = control.text;
            row.appendChild(button);
        });

        cartItems.appendChild(row);
    });

    if (cart.size === 0) {
        cartItems.textContent = "Your cart is empty.";
    }

    cartCount.textContent = itemCount;
    cartTotal.textContent = `Total: ${formatPrice(total)}`;
}

cartItems.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-action]");
    if (!button) return;

    const productId = button.dataset.productId;
    const quantity = cart.get(productId);

    if (button.dataset.action === "increase") {
        cart.set(productId, quantity + 1);
    } else if (button.dataset.action === "decrease" && quantity > 1) {
        cart.set(productId, quantity - 1);
    } else {
        cart.delete(productId);
    }

    renderCart();
});

checkoutForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (cart.size === 0) {
        checkoutMessage.textContent = "Add at least one product before checkout.";
        return;
    }

    const order = Object.fromEntries(new FormData(checkoutForm));
    checkoutMessage.textContent =
        `Demo order for ${order.name} is ready. Delivery: ${order.location}. ` +
        `Contact: ${order.email}, ${order.phone}. Payment: ${order.payment}. ` +
        `Total: ${cartTotal.textContent.replace("Total: ", "")}. No payment was processed.`;

    cart.clear();
    checkoutForm.reset();
    renderCart();
});

renderCart();