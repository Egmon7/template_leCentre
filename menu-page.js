const menuSectionsRoot = document.getElementById("menu-sections");
const menuPageNav = document.getElementById("menu-page-nav");
const orderModal = document.getElementById("order-modal");
const orderModalBackdrop = document.querySelector("#order-modal .order-modal__backdrop");
const orderModalClose = document.querySelector("#order-modal .order-modal__close");
const orderModalCategory = document.getElementById("order-modal-category");
const orderModalTitle = document.getElementById("order-modal-title");
const orderModalDesc = document.getElementById("order-modal-desc");
const orderModalPrice = document.getElementById("order-modal-price");
const orderModalQty = document.getElementById("order-modal-qty");
const orderModalAdd = document.getElementById("order-modal-add");
const orderCart = document.getElementById("order-cart");
const orderCartCount = document.getElementById("order-cart-count");
const orderCartView = document.getElementById("order-cart-view");
const cartModal = document.getElementById("cart-modal");
const cartModalBackdrop = document.querySelector("#cart-modal .order-modal__backdrop");
const cartModalClose = document.querySelector(".cart-modal__close");
const cartModalList = document.getElementById("cart-modal-list");
const cartModalEmpty = document.getElementById("cart-modal-empty");
const cartModalDelivery = document.getElementById("cart-modal-delivery");
const cartCustomerName = document.getElementById("cart-customer-name");
const cartCustomerAddress = document.getElementById("cart-customer-address");
const cartModalTotal = document.getElementById("cart-modal-total");

let cart = [];
let currentItem = null;

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function renderMenuTableItem(category, item, groupTitle) {
  const payload = JSON.stringify({
    category,
    categoryTitle: menuData[category].title,
    group: groupTitle || "",
    name: item.name,
    desc: item.desc || "",
    price: item.price,
  }).replaceAll('"', "&quot;");

  return `
    <button
      class="menu-table__item"
      type="button"
      data-item="${payload}"
      aria-label="Commander ${escapeHtml(item.name)}"
    >
      <span class="menu-table__name">${escapeHtml(item.name)}</span>
      <span class="menu-table__price">${escapeHtml(item.price)}</span>
    </button>
  `;
}

function renderMenuTable(category, items, groupTitle) {
  return `
    <div class="menu-table">
      ${items.map((item) => renderMenuTableItem(category, item, groupTitle)).join("")}
    </div>
  `;
}

function renderCategorySection(category) {
  const data = menuData[category];
  const meta = categoryMeta[category];
  let itemsHtml = "";

  if (data.groups) {
    itemsHtml = data.groups
      .map(
        (group) => `
          <div class="menu-category__group">
            <h3 class="menu-category__subtitle">${escapeHtml(group.title)}</h3>
            ${renderMenuTable(category, group.items, group.title)}
          </div>
        `
      )
      .join("");
  } else {
    itemsHtml = renderMenuTable(category, data.items);
  }

  return `
    <section class="menu-category" id="${category}">
      <div class="menu-category__body section-inner">
        <header class="menu-category__head">
          <img class="menu-category__thumb" src="${meta.image}" alt="" />
          <h2>${escapeHtml(data.title)}</h2>
        </header>
        ${itemsHtml}
      </div>
    </section>
  `;
}

function renderPageNav() {
  menuPageNav.innerHTML = categoryOrder
    .map(
      (category) => `
        <a class="menu-page__nav-link" href="#${category}">${escapeHtml(categoryMeta[category].title)}</a>
      `
    )
    .join("");
}

function renderMenuPage() {
  renderPageNav();
  menuSectionsRoot.innerHTML = categoryOrder.map((category) => renderCategorySection(category)).join("");
}

function getCustomerInfo() {
  return {
    name: cartCustomerName.value.trim(),
    address: cartCustomerAddress.value.trim(),
  };
}

function updateCartTotal() {
  if (!cartModalTotal) return;
  const total = getCartTotal(cart);
  cartModalTotal.textContent = total > 0 ? `~${total} LC` : "—";
}

function renderCartModal() {
  if (cart.length === 0) {
    cartModalList.innerHTML = "";
    cartModalEmpty.hidden = false;
    cartModalDelivery.disabled = true;
    updateCartTotal();
    return;
  }

  cartModalEmpty.hidden = true;
  cartModalDelivery.disabled = false;

  cartModalList.innerHTML = cart
    .map(
      (item, index) => `
        <li class="cart-modal__item">
          <div class="cart-modal__item-info">
            <strong>${escapeHtml(item.name)}</strong>
            <span>${escapeHtml(item.categoryTitle)}${item.group ? ` · ${escapeHtml(item.group)}` : ""}</span>
          </div>
          <div class="cart-modal__item-meta">
            <div class="cart-modal__qty-controls">
              <button class="cart-modal__qty-btn" type="button" data-qty-minus="${index}" aria-label="Diminuer">−</button>
              <span class="cart-modal__qty-value">${item.qty}</span>
              <button class="cart-modal__qty-btn" type="button" data-qty-plus="${index}" aria-label="Augmenter">+</button>
            </div>
            <span class="cart-modal__price">${escapeHtml(item.price)}</span>
            <button class="cart-modal__remove" type="button" data-remove-index="${index}" aria-label="Retirer ${escapeHtml(item.name)}">×</button>
          </div>
        </li>
      `
    )
    .join("");

  updateCartTotal();
}

function updateCartUI() {
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);

  if (totalItems === 0) {
    orderCart.hidden = true;
    if (!cartModal.hidden) {
      closeCartModal();
    }
    return;
  }

  orderCart.hidden = false;
  orderCartCount.textContent =
    totalItems === 1 ? "1 article sélectionné" : `${totalItems} articles sélectionnés`;

  if (!cartModal.hidden) {
    renderCartModal();
  }
}

function openOrderModal(item) {
  currentItem = item;
  orderModalCategory.textContent = item.group ? `${item.categoryTitle} · ${item.group}` : item.categoryTitle;
  orderModalTitle.textContent = item.name;
  orderModalDesc.textContent = item.desc || "Sélectionnez la quantité souhaitée pour votre commande.";
  orderModalPrice.textContent = item.price;
  orderModalQty.value = "1";

  orderModal.hidden = false;
  document.body.classList.add("order-open");
}

function closeOrderModal() {
  orderModal.hidden = true;
  document.body.classList.remove("order-open");
  currentItem = null;
}

function openCartModal() {
  if (cart.length === 0) return;

  renderCartModal();
  cartModal.hidden = false;
  document.body.classList.add("order-open");
}

function closeCartModal() {
  cartModal.hidden = true;
  if (orderModal.hidden) {
    document.body.classList.remove("order-open");
  }
}

function addCurrentItemToCart() {
  if (!currentItem) return;

  const qty = Math.max(1, Number(orderModalQty.value) || 1);
  const existing = cart.find((entry) => entry.name === currentItem.name && entry.price === currentItem.price);

  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ ...currentItem, qty });
  }

  updateCartUI();
  closeOrderModal();
}

function removeCartItem(index) {
  cart.splice(index, 1);
  updateCartUI();
  renderCartModal();
}

function changeCartQty(index, delta) {
  const item = cart[index];
  if (!item) return;

  item.qty += delta;

  if (item.qty <= 0) {
    cart.splice(index, 1);
  }

  updateCartUI();
  renderCartModal();
}

function sendDeliveryOrder() {
  const customer = getCustomerInfo();

  if (!customer.name) {
    cartCustomerName.focus();
    return;
  }

  if (!customer.address) {
    cartCustomerAddress.focus();
    return;
  }

  window.open(getDeliveryUrl(cart, customer), "_blank", "noopener,noreferrer");
}

function scrollToHash() {
  const hash = window.location.hash.replace("#", "");
  if (!hash) return;

  const target = document.getElementById(hash);
  if (target) {
    window.setTimeout(() => {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 120);
  }
}

renderMenuPage();
updateCartUI();
scrollToHash();
window.addEventListener("hashchange", scrollToHash);

menuSectionsRoot.addEventListener("click", (event) => {
  const button = event.target.closest(".menu-table__item");
  if (!button) return;

  const item = JSON.parse(button.dataset.item.replaceAll("&quot;", '"'));
  openOrderModal(item);
});

orderModalAdd.addEventListener("click", addCurrentItemToCart);
orderModalClose.addEventListener("click", closeOrderModal);
orderModalBackdrop.addEventListener("click", closeOrderModal);

orderCartView.addEventListener("click", openCartModal);
cartModalClose.addEventListener("click", closeCartModal);
cartModalBackdrop.addEventListener("click", closeCartModal);
cartModalDelivery.addEventListener("click", sendDeliveryOrder);

cartModalList.addEventListener("click", (event) => {
  const minusBtn = event.target.closest("[data-qty-minus]");
  if (minusBtn) {
    changeCartQty(Number(minusBtn.dataset.qtyMinus), -1);
    return;
  }

  const plusBtn = event.target.closest("[data-qty-plus]");
  if (plusBtn) {
    changeCartQty(Number(plusBtn.dataset.qtyPlus), 1);
    return;
  }

  const removeBtn = event.target.closest(".cart-modal__remove");
  if (removeBtn) {
    removeCartItem(Number(removeBtn.dataset.removeIndex));
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;

  if (!cartModal.hidden) {
    closeCartModal();
    return;
  }

  if (!orderModal.hidden) {
    closeOrderModal();
  }
});
