// ==================== PRODUCT DATABASE (Hardcoded) ====================
const SAMPLE_PRODUCTS = [
  {
    id: 1,
    name: "Wireless Headphones",
    category: "Electronics",
    price: 2499,
    originalPrice: 3999,
    rating: 4.5,
    stock: 15,
    image: "🎧",
    description: "Noise-cancelling, 30hr battery life, Bluetooth 5.0",
    badge: "Best Seller",
  },
  {
    id: 2,
    name: "Smartphone X",
    category: "Electronics",
    price: 18999,
    originalPrice: 24999,
    rating: 4.7,
    stock: 8,
    image: "📱",
    description: "6.5 inch display, 128GB, 5G ready",
    badge: "Sale",
  },
  {
    id: 3,
    name: "Gaming Laptop",
    category: "Electronics",
    price: 64999,
    originalPrice: 79999,
    rating: 4.8,
    stock: 3,
    image: "💻",
    description: "RTX 3060, 16GB RAM, 512GB SSD",
    badge: "Limited",
  },
  {
    id: 4,
    name: "Mechanical Keyboard",
    category: "Accessories",
    price: 2999,
    originalPrice: 4499,
    rating: 4.3,
    stock: 20,
    image: "⌨️",
    description: "RGB backlit, blue switches, wired",
    badge: "",
  },
  {
    id: 5,
    name: "Wireless Mouse",
    category: "Accessories",
    price: 899,
    originalPrice: 1499,
    rating: 4.4,
    stock: 12,
    image: "🖱️",
    description: "Ergonomic, 1600 DPI, USB receiver",
    badge: "",
  },
  {
    id: 6,
    name: "Running Shoes",
    category: "Fashion",
    price: 3499,
    originalPrice: 5999,
    rating: 4.6,
    stock: 5,
    image: "👟",
    description: "Lightweight, breathable, memory foam",
    badge: "Trending",
  },
  {
    id: 7,
    name: "Backpack",
    category: "Fashion",
    price: 1299,
    originalPrice: 2499,
    rating: 4.2,
    stock: 10,
    image: "🎒",
    description: "Waterproof, 25L, laptop compartment",
    badge: "",
  },
  {
    id: 8,
    name: "Smart Watch",
    category: "Electronics",
    price: 3999,
    originalPrice: 5999,
    rating: 4.5,
    stock: 7,
    image: "⌚",
    description: "Heart rate, GPS, 7-day battery",
    badge: "New",
  },
  {
    id: 9,
    name: "Bluetooth Speaker",
    category: "Electronics",
    price: 1999,
    originalPrice: 3499,
    rating: 4.3,
    stock: 14,
    image: "🔊",
    description: "Waterproof, 20W, deep bass",
    badge: "",
  },
  {
    id: 10,
    name: "Cotton T-Shirt",
    category: "Fashion",
    price: 499,
    originalPrice: 999,
    rating: 4.0,
    stock: 30,
    image: "👕",
    description: "100% cotton, premium quality",
    badge: "",
  },
  // ==================== 2 NEW PRODUCTS ADDED ====================
  {
    id: 11,
    name: "Noise Cancelling Earbuds",
    category: "Electronics",
    price: 4499,
    originalPrice: 6999,
    rating: 4.9,
    stock: 12,
    image: "🎵",
    description:
      "Active noise cancellation, 40hr playtime, wireless charging case",
    badge: "Best Seller",
  },
  {
    id: 12,
    name: "Premium Leather Jacket",
    category: "Fashion",
    price: 4999,
    originalPrice: 8999,
    rating: 4.7,
    stock: 6,
    image: "🧥",
    description:
      "Genuine leather, quilted lining, multiple pockets, classic fit",
    badge: "Winter Sale",
  },
];

// ==================== GLOBAL STATE ====================
let currentCart = []; // { id, quantity }
let currentProducts = [...SAMPLE_PRODUCTS];
let activeCategory = "All";
let currentSort = "default";
let searchTerm = "";
let appliedCoupon = null; // { code, discountPercent, freeShipping }
let orderHistory = [];

// ==================== Helper Functions ====================
function showToast(msg, duration = 2000) {
  const toast = document.getElementById("toastMessage");
  toast.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), duration);
}

// Save/Load Cart
function saveCartToLocal() {
  localStorage.setItem("offlineCart", JSON.stringify(currentCart));
}
function loadCartFromLocal() {
  const saved = localStorage.getItem("offlineCart");
  if (saved) currentCart = JSON.parse(saved);
  else currentCart = [];
  updateCartBadge();
}
function saveOrderHistory() {
  localStorage.setItem("offlineOrders", JSON.stringify(orderHistory));
}
function loadOrderHistory() {
  const saved = localStorage.getItem("offlineOrders");
  if (saved) orderHistory = JSON.parse(saved);
}
function saveThemePreference(theme) {
  localStorage.setItem("offlineTheme", theme);
}
function loadTheme() {
  const theme = localStorage.getItem("offlineTheme");
  if (theme === "dark") document.body.classList.add("dark");
  else document.body.classList.remove("dark");
}
function saveCheckoutDraft() {
  const draft = {
    fullName: document.getElementById("fullName")?.value || "",
    email: document.getElementById("email")?.value || "",
    phone: document.getElementById("phone")?.value || "",
    address: document.getElementById("address")?.value || "",
    city: document.getElementById("city")?.value || "",
    pincode: document.getElementById("pincode")?.value || "",
    payment:
      document.getElementById("paymentMethod")?.value || "Cash on Delivery",
  };
  localStorage.setItem("checkoutDraft", JSON.stringify(draft));
}
function loadCheckoutDraft() {
  const draft = localStorage.getItem("checkoutDraft");
  if (draft) {
    const data = JSON.parse(draft);
    if (document.getElementById("fullName"))
      document.getElementById("fullName").value = data.fullName || "";
    if (document.getElementById("email"))
      document.getElementById("email").value = data.email || "";
    if (document.getElementById("phone"))
      document.getElementById("phone").value = data.phone || "";
    if (document.getElementById("address"))
      document.getElementById("address").value = data.address || "";
    if (document.getElementById("city"))
      document.getElementById("city").value = data.city || "";
    if (document.getElementById("pincode"))
      document.getElementById("pincode").value = data.pincode || "";
    if (document.getElementById("paymentMethod"))
      document.getElementById("paymentMethod").value =
        data.payment || "Cash on Delivery";
  }
}

// ==================== CART CALCULATIONS ====================
function getProductById(id) {
  return SAMPLE_PRODUCTS.find((p) => p.id === id);
}
function updateCartBadge() {
  const totalQty = currentCart.reduce((sum, item) => sum + item.quantity, 0);
  document.getElementById("cartCountDisplay").innerText = totalQty;
  document
    .querySelectorAll(".cart-count")
    .forEach((el) => (el.innerText = totalQty));
}
function calculateCartTotals() {
  let subtotal = 0;
  let totalItems = 0;
  for (let item of currentCart) {
    const product = getProductById(item.id);
    if (product) {
      subtotal += product.price * item.quantity;
      totalItems += item.quantity;
    }
  }
  let shipping = subtotal > 999 ? 0 : 60;
  let tax = subtotal * 0.05;
  let discountAmount = 0;
  if (appliedCoupon) {
    if (appliedCoupon.code === "SAVE10") discountAmount = subtotal * 0.1;
    if (appliedCoupon.code === "FREESHIP") shipping = 0;
  }
  let grandTotal = subtotal + tax + shipping - discountAmount;
  return { subtotal, shipping, tax, discountAmount, grandTotal, totalItems };
}
function renderCartUI() {
  const cartContainer = document.getElementById("cartItemsList");
  if (!cartContainer) return;
  if (currentCart.length === 0) {
    cartContainer.innerHTML = "<p>Your cart is empty 🛒</p>";
    document.getElementById("cartSubtotal").innerText = "0";
    document.getElementById("cartShipping").innerText = "0";
    document.getElementById("cartTax").innerText = "0";
    document.getElementById("cartGrandTotal").innerText = "0";
    return;
  }
  let html = "";
  for (let item of currentCart) {
    const prod = getProductById(item.id);
    if (!prod) continue;
    html += `
            <div class="cart-item">
                <div style="font-size:2rem;">${prod.image}</div>
                <div style="flex:1">
                    <strong>${prod.name}</strong><br>
                    ₹${prod.price} x ${item.quantity} = ₹${prod.price * item.quantity}
                </div>
                <div>
                    <button class="cart-qty-inc" data-id="${prod.id}">+</button>
                    <span>${item.quantity}</span>
                    <button class="cart-qty-dec" data-id="${prod.id}">-</button>
                    <button class="cart-remove" data-id="${prod.id}" style="background:var(--danger); color:white;">🗑️</button>
                </div>
            </div>
        `;
  }
  cartContainer.innerHTML = html;
  const totals = calculateCartTotals();
  document.getElementById("cartSubtotal").innerText = totals.subtotal;
  document.getElementById("cartShipping").innerText = totals.shipping;
  document.getElementById("cartTax").innerText = totals.tax.toFixed(2);
  document.getElementById("cartGrandTotal").innerText =
    totals.grandTotal.toFixed(2);

  // attach events
  document.querySelectorAll(".cart-qty-inc").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const id = parseInt(btn.dataset.id);
      increaseQuantity(id);
    });
  });
  document.querySelectorAll(".cart-qty-dec").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const id = parseInt(btn.dataset.id);
      decreaseQuantity(id);
    });
  });
  document.querySelectorAll(".cart-remove").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const id = parseInt(btn.dataset.id);
      removeFromCart(id);
    });
  });
}
function addToCart(productId) {
  const product = getProductById(productId);
  if (!product) return;
  const cartItem = currentCart.find((item) => item.id === productId);
  if (cartItem) {
    if (cartItem.quantity + 1 > product.stock) {
      showToast(`Only ${product.stock} in stock!`);
      return;
    }
    cartItem.quantity++;
  } else {
    if (product.stock <= 0) {
      showToast("Out of stock!");
      return;
    }
    currentCart.push({ id: productId, quantity: 1 });
  }
  saveCartToLocal();
  updateCartBadge();
  renderCartUI();
  renderProducts(); // re-render to update stock status buttons
  showToast(`${product.name} added to cart 🎉`);
}
function removeFromCart(productId) {
  currentCart = currentCart.filter((item) => item.id !== productId);
  saveCartToLocal();
  updateCartBadge();
  renderCartUI();
  renderProducts();
}
function increaseQuantity(productId) {
  const item = currentCart.find((i) => i.id === productId);
  const product = getProductById(productId);
  if (item && product && item.quantity < product.stock) {
    item.quantity++;
    saveCartToLocal();
    renderCartUI();
    renderProducts();
  } else showToast("Stock limit reached");
}
function decreaseQuantity(productId) {
  const item = currentCart.find((i) => i.id === productId);
  if (item) {
    if (item.quantity > 1) {
      item.quantity--;
      saveCartToLocal();
    } else {
      removeFromCart(productId);
    }
    renderCartUI();
    renderProducts();
  }
}
function clearCart() {
  if (confirm("Clear entire cart?")) {
    currentCart = [];
    appliedCoupon = null;
    saveCartToLocal();
    updateCartBadge();
    renderCartUI();
    renderProducts();
    showToast("Cart cleared");
  }
}
function applyCoupon(code) {
  if (code === "SAVE10") {
    appliedCoupon = {
      code: "SAVE10",
      discountPercent: 10,
      freeShipping: false,
    };
    showToast("10% discount applied!");
  } else if (code === "FREESHIP") {
    appliedCoupon = {
      code: "FREESHIP",
      discountPercent: 0,
      freeShipping: true,
    };
    showToast("Free shipping applied!");
  } else {
    showToast("Invalid coupon");
    return false;
  }
  renderCartUI();
  return true;
}

// ==================== PRODUCT FILTER, SORT, RENDER ====================
function getFilteredProducts() {
  let filtered = SAMPLE_PRODUCTS.filter((p) => {
    const matchCategory =
      activeCategory === "All" || p.category === activeCategory;
    const matchSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchCategory && matchSearch;
  });
  if (currentSort === "priceAsc") filtered.sort((a, b) => a.price - b.price);
  else if (currentSort === "priceDesc")
    filtered.sort((a, b) => b.price - a.price);
  else if (currentSort === "rating")
    filtered.sort((a, b) => b.rating - a.rating);
  else filtered.sort((a, b) => a.id - b.id);
  return filtered;
}
function renderProducts() {
  const container = document.getElementById("productsGrid");
  const filtered = getFilteredProducts();
  if (filtered.length === 0) {
    container.innerHTML =
      "<p style='text-align:center;'>No products found 😞</p>";
    return;
  }
  let html = "";
  filtered.forEach((prod) => {
    const cartItem = currentCart.find((i) => i.id === prod.id);
    const qtyInCart = cartItem ? cartItem.quantity : 0;
    const isOutOfStock = prod.stock === 0;
    const lowStock = prod.stock > 0 && prod.stock <= 3;
    html += `
            <div class="product-card">
                <div class="product-img">${prod.image}</div>
                <div class="product-info">
                    <div class="product-title">${prod.name}</div>
                    <div class="price-row">
                        <span class="current-price">₹${prod.price}</span>
                        <span class="old-price">₹${prod.originalPrice}</span>
                    </div>
                    <div>⭐ ${prod.rating} • ${prod.category}</div>
                    <div><span class="stock-badge ${isOutOfStock ? "out-stock" : lowStock ? "low-stock" : "in-stock"}">${isOutOfStock ? "Out of Stock" : lowStock ? `Only ${prod.stock} left` : "In Stock"}</span></div>
                    <div class="card-buttons">
                        <button class="btn-primary add-cart-btn" data-id="${prod.id}" ${isOutOfStock ? "disabled" : ""}>${qtyInCart > 0 ? `🛒 +${qtyInCart}` : "Add to Cart"}</button>
                        <button class="btn-outline detail-btn" data-id="${prod.id}">Details</button>
                    </div>
                </div>
            </div>
        `;
  });
  container.innerHTML = html;
  document.querySelectorAll(".add-cart-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const id = parseInt(btn.dataset.id);
      addToCart(id);
    });
  });
  document.querySelectorAll(".detail-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const id = parseInt(btn.dataset.id);
      showProductDetail(id);
    });
  });
}
function showProductDetail(id) {
  const prod = getProductById(id);
  if (!prod) return;
  const modal = document.getElementById("detailModal");
  const content = document.getElementById("detailContent");
  content.innerHTML = `
        <button class="close-modal" id="closeDetailBtn" style="float:right;">✕</button>
        <div style="text-align:center; font-size:4rem;">${prod.image}</div>
        <h2>${prod.name}</h2>
        <p>${prod.description}</p>
        <p><strong>Price:</strong> ₹${prod.price} <del>₹${prod.originalPrice}</del></p>
        <p>⭐ ${prod.rating} | Category: ${prod.category}</p>
        <p>${prod.stock > 0 ? `In Stock: ${prod.stock}` : "Out of Stock"}</p>
        <button class="btn-primary" id="detailAddCart" data-id="${prod.id}" ${prod.stock === 0 ? "disabled" : ""}>Add to Cart</button>
    `;
  modal.classList.add("active");
  document
    .getElementById("closeDetailBtn")
    ?.addEventListener("click", () => modal.classList.remove("active"));
  document.getElementById("detailAddCart")?.addEventListener("click", (e) => {
    addToCart(prod.id);
    modal.classList.remove("active");
  });
}
function populateCategories() {
  const cats = ["All", ...new Set(SAMPLE_PRODUCTS.map((p) => p.category))];
  const container = document.getElementById("categoryFilters");
  container.innerHTML = cats
    .map(
      (cat) =>
        `<span class="filter-chip ${activeCategory === cat ? "active" : ""}" data-cat="${cat}">${cat}</span>`,
    )
    .join("");
  document.querySelectorAll(".filter-chip").forEach((chip) => {
    chip.addEventListener("click", (e) => {
      activeCategory = chip.dataset.cat;
      populateCategories();
      renderProducts();
    });
  });
}

// ==================== CHECKOUT & ORDER ====================
function placeOrder() {
  if (currentCart.length === 0) {
    showToast("Cart is empty");
    return false;
  }
  const name = document.getElementById("fullName").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const address = document.getElementById("address").value.trim();
  const city = document.getElementById("city").value.trim();
  const pincode = document.getElementById("pincode").value.trim();
  if (!name || !email || !phone || !address || !city || !pincode) {
    document.getElementById("checkoutError").innerText = "All fields required!";
    return false;
  }
  if (!email.includes("@")) {
    document.getElementById("checkoutError").innerText = "Valid email required";
    return false;
  }
  const totals = calculateCartTotals();
  const orderItems = currentCart.map((item) => {
    const p = getProductById(item.id);
    return {
      id: p.id,
      name: p.name,
      price: p.price,
      quantity: item.quantity,
      image: p.image,
    };
  });
  const newOrder = {
    orderId: "ORD" + Date.now() + Math.floor(Math.random() * 1000),
    date: new Date().toLocaleString(),
    customerName: name,
    email,
    phone,
    address,
    city,
    pincode,
    paymentMethod: document.getElementById("paymentMethod").value,
    items: orderItems,
    subtotal: totals.subtotal,
    shipping: totals.shipping,
    tax: totals.tax,
    discount: totals.discountAmount,
    grandTotal: totals.grandTotal,
    couponUsed: appliedCoupon?.code || null,
  };
  orderHistory.unshift(newOrder);
  saveOrderHistory();
  // clear cart and reset
  currentCart = [];
  appliedCoupon = null;
  saveCartToLocal();
  updateCartBadge();
  renderCartUI();
  renderProducts();
  // show success modal
  const successModal = document.getElementById("successModal");
  const successDetails = document.getElementById("successDetails");
  successDetails.innerHTML = `
        <p>Order ID: ${newOrder.orderId}</p>
        <p>Date: ${newOrder.date}</p>
        <p>Name: ${newOrder.customerName}</p>
        <p>Total Paid: ₹${newOrder.grandTotal.toFixed(2)}</p>
        <p>Payment: ${newOrder.paymentMethod}</p>
        <p>📦 Items: ${newOrder.items.length} products</p>
    `;
  successModal.classList.add("active");
  document.getElementById("checkoutModal").classList.remove("active");
  document.getElementById("cartSidebar").classList.remove("open");
  document.getElementById("overlay").style.display = "none";
  showToast("Order placed successfully!");
  return true;
}

// ==================== ORDER HISTORY UI ====================
function renderOrderHistoryModal() {
  const historyDiv = document.getElementById("historyList");
  if (!orderHistory.length) {
    historyDiv.innerHTML = "<p>No orders yet. Start shopping!</p>";
    return;
  }
  historyDiv.innerHTML = orderHistory
    .map(
      (order) => `
        <div class="order-history-item">
            <strong>${order.orderId}</strong> - ${order.date}<br>
            ${order.customerName} | ₹${order.grandTotal.toFixed(2)} | ${order.paymentMethod}<br>
            Items: ${order.items.length} | <button class="viewOrderBtn" data-id="${order.orderId}">View</button>
        </div>
    `,
    )
    .join("");
  document.querySelectorAll(".viewOrderBtn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const oid = btn.dataset.id;
      const order = orderHistory.find((o) => o.orderId === oid);
      alert(
        `Order ${oid}\nItems: ${order.items.map((i) => `${i.name} x${i.quantity}`).join(", ")}\nTotal: ₹${order.grandTotal}`,
      );
    });
  });
}

// ==================== EVENT LISTENERS & INIT ====================
function setupEventListeners() {
  document.getElementById("searchInput").addEventListener("input", (e) => {
    searchTerm = e.target.value;
    renderProducts();
  });
  document.getElementById("sortSelect").addEventListener("change", (e) => {
    currentSort = e.target.value;
    renderProducts();
  });
  document.getElementById("themeToggleBtn").addEventListener("click", () => {
    document.body.classList.toggle("dark");
    saveThemePreference(
      document.body.classList.contains("dark") ? "dark" : "light",
    );
  });
  document.getElementById("cartIconBtn").addEventListener("click", () => {
    document.getElementById("cartSidebar").classList.add("open");
    document.getElementById("overlay").style.display = "block";
  });
  document.getElementById("closeCartBtn").addEventListener("click", () => {
    document.getElementById("cartSidebar").classList.remove("open");
    document.getElementById("overlay").style.display = "none";
  });
  document.getElementById("overlay").addEventListener("click", () => {
    document.getElementById("cartSidebar").classList.remove("open");
    document.getElementById("overlay").style.display = "none";
  });
  document.getElementById("clearCartBtn").addEventListener("click", clearCart);
  document.getElementById("applyCouponBtn").addEventListener("click", () => {
    const code = document
      .getElementById("couponInput")
      .value.trim()
      .toUpperCase();
    applyCoupon(code);
  });
  document
    .getElementById("checkoutSidebarBtn")
    .addEventListener("click", () => {
      if (currentCart.length === 0) {
        showToast("Cart empty");
        return;
      }
      document.getElementById("checkoutModal").classList.add("active");
      loadCheckoutDraft();
      document.getElementById("cartSidebar").classList.remove("open");
      document.getElementById("overlay").style.display = "none";
    });
  document.getElementById("closeCheckoutBtn").addEventListener("click", () => {
    document.getElementById("checkoutModal").classList.remove("active");
  });
  document.getElementById("checkoutForm").addEventListener("submit", (e) => {
    e.preventDefault();
    placeOrder();
  });
  document.getElementById("closeSuccessBtn").addEventListener("click", () => {
    document.getElementById("successModal").classList.remove("active");
  });
  document.getElementById("shopNowBtn").addEventListener("click", () => {
    document
      .getElementById("productsGrid")
      .scrollIntoView({ behavior: "smooth" });
  });
  document.getElementById("orderHistoryBtn")?.addEventListener("click", () => {
    renderOrderHistoryModal();
    document.getElementById("historyModal").classList.add("active");
  });
  document.getElementById("closeHistoryBtn")?.addEventListener("click", () => {
    document.getElementById("historyModal").classList.remove("active");
  });
  // Save checkout form draft on input
  const formInputs = [
    "fullName",
    "email",
    "phone",
    "address",
    "city",
    "pincode",
    "paymentMethod",
  ];
  formInputs.forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("input", saveCheckoutDraft);
  });
  document.getElementById("paymentMethod")?.addEventListener("change", (e) => {
    const cardFields = document.getElementById("cardFields");
    if (cardFields)
      cardFields.style.display = e.target.value.includes("Card")
        ? "block"
        : "none";
    saveCheckoutDraft();
  });
}

function init() {
  loadCartFromLocal();
  loadOrderHistory();
  loadTheme();
  populateCategories();
  renderProducts();
  renderCartUI();
  updateCartBadge();
  setupEventListeners();
}
init();