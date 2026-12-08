const cart = [];

const cartPanel = document.querySelector(".cart-panel");
const cartItems = document.querySelector(".cart-items");
const cartCount = document.querySelector(".cart-count");
const cartTotal = document.querySelector(".cart-total strong");
const checkoutButton = document.querySelector(".checkout-button");

document.querySelectorAll(".category").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelector(".category.active").classList.remove("active");
    button.classList.add("active");

    document.querySelectorAll(".product").forEach((product) => {
      const isVisible =
        button.dataset.category === "all" ||
        product.dataset.category === button.dataset.category;
      product.classList.toggle("hidden", !isVisible);
    });
  });
});

document.querySelectorAll(".add-button").forEach((button) => {
  button.addEventListener("click", () => {
    cart.push({
      name: button.dataset.name,
      price: Number(button.dataset.price),
    });
    renderCart();
  });
});

function renderCart() {
  cartCount.textContent = String(cart.length);

  if (cart.length === 0) {
    cartItems.innerHTML = '<p class="empty-cart">Корзина пуста</p>';
  } else {
    cartItems.innerHTML = cart
      .map(
        (item, index) =>
          `<div class="cart-item">
            <span>${item.name}</span>
            <strong>${item.price} ₽</strong>
            <button type="button" data-remove="${index}" aria-label="Удалить ${item.name}">×</button>
          </div>`
      )
      .join("");
  }

  const total = cart.reduce((sum, item) => sum + item.price, 0);
  cartTotal.textContent = `${total} ₽`;
  checkoutButton.disabled = cart.length === 0;

  document.querySelectorAll("[data-remove]").forEach((button) => {
    button.addEventListener("click", () => {
      cart.splice(Number(button.dataset.remove), 1);
      renderCart();
    });
  });
}

document.querySelector(".cart-button").addEventListener("click", () => {
  cartPanel.classList.add("open");
  cartPanel.setAttribute("aria-hidden", "false");
});

document.querySelector(".cart-close").addEventListener("click", closeCart);
document.querySelector(".cart-backdrop").addEventListener("click", closeCart);

function closeCart() {
  cartPanel.classList.remove("open");
  cartPanel.setAttribute("aria-hidden", "true");
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeCart();
  }
});