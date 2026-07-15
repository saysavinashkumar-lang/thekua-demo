const products = [
  {
    id: "gud-thekua",
    name: "Desi Ghee Gud Thekua",
    shortName: "Gud",
    weight: "400g pack",
    description: "Aata, jaggery, coconut and saunf in a crisp homestyle cookie.",
    price: 369,
    compareAt: 450,
    rating: "4.98 / 5.0",
    theme: "linear-gradient(135deg, #b95016, #6d2d14)",
  },
  {
    id: "chini-thekua",
    name: "Desi Ghee Chini Thekua",
    shortName: "Chini",
    weight: "400g pack",
    description: "Classic sugar thekua with a rich desi ghee aroma.",
    price: 349,
    compareAt: 420,
    rating: "4.97 / 5.0",
    theme: "linear-gradient(135deg, #d8912b, #8f3b15)",
  },
  {
    id: "namak-para",
    name: "Aata Namak Para",
    shortName: "Nimki",
    weight: "400g pack",
    description: "Crunchy aata nimki for tea-time snacking and travel munching.",
    price: 299,
    compareAt: 400,
    rating: "4.96 / 5.0",
    theme: "linear-gradient(135deg, #c66b22, #924815)",
  },
  {
    id: "dal-moth",
    name: "Dal Moth Channa Dal",
    shortName: "Dal",
    weight: "400g pack",
    description: "Spicy, crunchy channa dal mixture with a balanced masala kick.",
    price: 299,
    compareAt: 400,
    rating: "4.98 / 5.0",
    theme: "linear-gradient(135deg, #a9441a, #522a15)",
  },
  {
    id: "combo-thekua",
    name: "Chini & Gud Thekua Combo",
    shortName: "Combo",
    weight: "400g each",
    description: "Two best-selling thekua packs for family sharing and gifting.",
    price: 699,
    compareAt: 850,
    rating: "4.98 / 5.0",
    theme: "linear-gradient(135deg, #ef9f32, #9b3e17)",
  },
  {
    id: "all-item-combo",
    name: "All Item Pack Combo 4 in 1",
    shortName: "4 in 1",
    weight: "400g each",
    description: "Gud thekua, chini thekua, namak para and dal moth in one value pack.",
    price: 1199,
    compareAt: 1499,
    rating: "4.98 / 5.0",
    theme: "linear-gradient(135deg, #7d3215, #f0a22e)",
  },
];

const whatsappNumber = "919876543210";
const cart = new Map();

const productGrid = document.querySelector("[data-product-grid]");
const cartDrawer = document.querySelector("[data-cart-drawer]");
const cartItems = document.querySelector("[data-cart-items]");
const cartTotal = document.querySelector("[data-cart-total]");
const cartCount = document.querySelector("[data-cart-count]");
const checkoutButton = document.querySelector("[data-checkout]");

const formatCurrency = (amount) =>
  `Rs. ${new Intl.NumberFormat("en-IN", {
    maximumFractionDigits: 0,
  }).format(amount)}`;

function renderProducts() {
  productGrid.innerHTML = products
    .map(
      (product) => `
        <article class="product-card">
          <div class="product-visual" style="background: ${product.theme}">
            ${product.shortName}
          </div>
          <div class="product-body">
            <div class="product-meta">${product.rating} | ${product.weight}</div>
            <h3>${product.name}</h3>
            <p>${product.description}</p>
            <div class="product-bottom">
              <div class="product-price">
                <strong>${formatCurrency(product.price)}</strong>
                <del>${formatCurrency(product.compareAt)}</del>
              </div>
              <button class="add-button" type="button" data-add-to-cart="${product.id}">
                Add to Cart
              </button>
            </div>
          </div>
        </article>
      `
    )
    .join("");
}

function getCartSummary() {
  return [...cart.values()].reduce(
    (summary, item) => ({
      count: summary.count + item.quantity,
      total: summary.total + item.price * item.quantity,
    }),
    { count: 0, total: 0 }
  );
}

function renderCart() {
  const items = [...cart.values()];
  const summary = getCartSummary();

  cartCount.textContent = summary.count;
  cartTotal.textContent = formatCurrency(summary.total);

  if (items.length === 0) {
    cartItems.innerHTML = `
      <div class="empty-cart">
        <strong>Your cart is empty.</strong>
        <p>Add your favourite snacks and checkout on WhatsApp.</p>
      </div>
    `;
    return;
  }

  cartItems.innerHTML = items
    .map(
      (item) => `
        <article class="cart-item">
          <div class="cart-thumb">${item.shortName}</div>
          <div class="cart-item-info">
            <h3>${item.name}</h3>
            <p>${formatCurrency(item.price)} | ${item.weight}</p>
            <div class="quantity-controls" aria-label="Quantity controls for ${item.name}">
              <button class="quantity-button" type="button" data-decrease="${item.id}">-</button>
              <strong>${item.quantity}</strong>
              <button class="quantity-button" type="button" data-increase="${item.id}">+</button>
            </div>
          </div>
        </article>
      `
    )
    .join("");
}

function addToCart(productId) {
  const product = products.find((item) => item.id === productId);
  if (!product) return;

  const existingItem = cart.get(productId);
  cart.set(productId, {
    ...product,
    quantity: existingItem ? existingItem.quantity + 1 : 1,
  });

  renderCart();
  openCart();
}

function updateQuantity(productId, difference) {
  const item = cart.get(productId);
  if (!item) return;

  const nextQuantity = item.quantity + difference;
  if (nextQuantity <= 0) {
    cart.delete(productId);
  } else {
    cart.set(productId, { ...item, quantity: nextQuantity });
  }

  renderCart();
}

function openCart() {
  cartDrawer.classList.add("is-open");
  cartDrawer.setAttribute("aria-hidden", "false");
}

function closeCart() {
  cartDrawer.classList.remove("is-open");
  cartDrawer.setAttribute("aria-hidden", "true");
}

function checkoutOnWhatsapp() {
  const items = [...cart.values()];
  if (items.length === 0) {
    openCart();
    return;
  }

  const summary = getCartSummary();
  const orderLines = items
    .map((item) => `- ${item.name} (${item.weight}) x ${item.quantity}: ${formatCurrency(item.price * item.quantity)}`)
    .join("\n");

  const message = `Namaste, mujhe ye order place karna hai:\n\n${orderLines}\n\nTotal: ${formatCurrency(
    summary.total
  )}\n\nPlease delivery charges aur payment details share kar dijiye.`;

  window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`, "_blank");
}

document.addEventListener("click", (event) => {
  const addButton = event.target.closest("[data-add-to-cart]");
  const increaseButton = event.target.closest("[data-increase]");
  const decreaseButton = event.target.closest("[data-decrease]");

  if (addButton) {
    addToCart(addButton.dataset.addToCart);
  }

  if (increaseButton) {
    updateQuantity(increaseButton.dataset.increase, 1);
  }

  if (decreaseButton) {
    updateQuantity(decreaseButton.dataset.decrease, -1);
  }

  if (event.target.closest("[data-cart-toggle]")) {
    openCart();
  }

  if (event.target.closest("[data-cart-close]") || event.target === cartDrawer) {
    closeCart();
  }
});

checkoutButton.addEventListener("click", checkoutOnWhatsapp);

renderProducts();
renderCart();
