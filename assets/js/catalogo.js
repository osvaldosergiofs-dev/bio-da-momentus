const products = {
  "porta-retrato-magnetico": {
    name: "Porta-retrato magnético",
    category: "Presentes",
    price: "R$ 68,60",
    image: "assets/images/catalog/porta-retrato-magnetico.jpg",
    variants: [
      { id: "porta-retrato-4-foto-imas", label: "Porta-retrato + 4 foto ímãs", price: 68.6 }
    ],
    summary: "Acompanha o porta-retrato e 4 foto ímãs personalizados.",
    details: [
      "Acompanha o porta-retrato magnético + 4 foto ímãs personalizados.",
      "Uma forma especial de reunir quatro momentos inesquecíveis em uma peça afetiva para presentear ou decorar seu cantinho."
    ]
  },
  "arvore-de-memoria": {
    name: "Árvore de memória",
    category: "Edição Natal",
    price: "R$ 144,00",
    image: "assets/images/catalog/arvore-de-memoria.jpg",
    variants: [
      { id: "arvore-10-imas", label: "Árvore + 10 foto ímãs", price: 144 }
    ],
    summary: "Inclui a árvore e 10 foto ímãs quadrados.",
    details: [
      "Acompanha a árvore + 10 foto ímãs quadrados.",
      "Monte uma árvore que conta a sua história: cada fotografia representa um momento, um sorriso, um abraço, uma conquista e as pessoas que tornam a vida mais bonita."
    ]
  },
  "foto-ima-redondo": {
    name: "Foto ímã redondo",
    category: "Foto ímã redondo",
    price: "R$ 12,90",
    image: "assets/images/catalog/foto-ima-redondo-01.jpg",
    images: [
      "assets/images/catalog/foto-ima-redondo-01.jpg",
      "assets/images/catalog/foto-ima-redondo-02.jpg",
      "assets/images/catalog/foto-ima-redondo-03.jpg"
    ],
    variants: [
      { id: "unidade", label: "1 unidade", price: 12.9 },
      { id: "kit-4", label: "Kit com 4 unidades", price: 47.6 },
      { id: "kit-6", label: "Kit com 6 unidades", price: 68.4 },
      { id: "kit-8", label: "Kit com 8 unidades", price: 87.2 },
      { id: "kit-10", label: "Kit com 10 unidades", price: 104 },
      { id: "kit-12", label: "Kit com 12 unidades", price: 118.8 }
    ],
    summary: "Unidade ou kits com até 12 ímãs personalizados.",
    details: [
      "Valor da unidade: R$ 12,90.",
      "Kit com 4 unidades: R$ 47,60 (R$ 11,90 cada).\nKit com 6 unidades: R$ 68,40 (R$ 11,40 cada).\nKit com 8 unidades: R$ 87,20 (R$ 10,90 cada).\nKit com 10 unidades: R$ 104,00 (R$ 10,40 cada).\nKit com 12 unidades: R$ 118,80 (R$ 9,99 cada).",
      "Foto ímãs redondos personalizados com as fotos que você ama, perfeitos para eternizar momentos, presentear ou decorar sua geladeira."
    ]
  },
  "calendario-magnetico": {
    name: "Calendário magnético personalizado",
    category: "Foto ímãs quadrado",
    price: "R$ 118,80",
    image: "assets/images/catalog/calendario-magnetico-01.jpg",
    images: [
      "assets/images/catalog/calendario-magnetico-01.jpg"
    ],
    variants: [
      { id: "kit-12", label: "Kit com 12 calendários", price: 118.8 }
    ],
    summary: "Kit com 12 calendários magnéticos personalizados.",
    details: [
      "Kit com 12 unidades de calendário magnético personalizado com foto ímã quadrado.",
      "Uma lembrança útil e afetiva para destacar aniversários, viagens, comemorações e recordações especiais durante todo o ano."
    ]
  },
  "lembrancinha-formatura": {
    name: "Lembrancinha de Formatura",
    category: "Lembrancinhas",
    oldPrice: "R$ 52,45",
    price: "R$ 42,45",
    image: "assets/images/catalog/lembrancinha-formatura-01.jpg",
    images: [
      "assets/images/catalog/lembrancinha-formatura-01.jpg",
      "assets/images/catalog/lembrancinha-formatura-02.jpg"
    ],
    variants: [
      { id: "kit-5", label: "Kit com 5 unidades", price: 42.45 },
      { id: "kit-10", label: "Kit com 10 unidades", price: 79.9 },
      { id: "kit-15", label: "Kit com 15 unidades", price: 112.35 }
    ],
    discount: "-19%",
    summary: "Ensino Médio e Faculdade · kits de 5, 10 ou 15.",
    details: [
      "Opções para Ensino Médio e Faculdade.",
      "Kit com 5 unidades: R$ 42,45 (R$ 8,49 cada).\nKit com 10 unidades: R$ 79,90 (R$ 7,99 cada).\nKit com 15 unidades: R$ 112,35 (R$ 7,49 cada).",
      "Uma lembrança personalizada e cheia de carinho para eternizar a alegria de uma etapa concluída."
    ]
  },
  "caixa-presente": {
    name: "Caixa de presente magnética",
    category: "Presentes",
    price: "R$ 72,99",
    image: "assets/images/catalog/caixa-de-presente-magnetica.jpg",
    variants: [
      { id: "caixa-4-imas", label: "Caixa + 4 ímãs", price: 72.99 }
    ],
    summary: "Acompanha a caixa personalizada e 4 ímãs.",
    details: [
      "Acompanha a caixa de presente magnética + 4 ímãs personalizados.",
      "Uma forma especial de transformar a entrega do presente em parte da memória."
    ]
  },
  "lembrancinha-abc": {
    name: "Lembrancinha do ABC",
    category: "Lembrancinhas",
    oldPrice: "R$ 52,45",
    price: "R$ 42,45",
    image: "assets/images/catalog/lembrancinha-abc-01.jpg",
    images: [
      "assets/images/catalog/lembrancinha-abc-01.jpg",
      "assets/images/catalog/lembrancinha-abc-02.jpg",
      "assets/images/catalog/lembrancinha-abc-03.jpg"
    ],
    variants: [
      { id: "kit-5", label: "Kit com 5 unidades", price: 42.45 },
      { id: "kit-10", label: "Kit com 10 unidades", price: 79.9 },
      { id: "kit-15", label: "Kit com 15 unidades", price: 112.35 }
    ],
    discount: "-19%",
    summary: "Kits de 5, 10 ou 15 lembrancinhas personalizadas.",
    details: [
      "Kit com 5 unidades: R$ 42,45 (R$ 8,49 cada).\nKit com 10 unidades: R$ 79,90 (R$ 7,99 cada).\nKit com 15 unidades: R$ 112,35 (R$ 7,49 cada).",
      "Uma recordação personalizada e cheia de carinho para guardar para sempre a alegria da formatura do ABC."
    ]
  },
  "lembrancinha-natal": {
    name: "Lembrancinha de Natal com ímã personalizado",
    category: "Edição Natal",
    oldPrice: "R$ 52,45",
    price: "R$ 42,45",
    image: "assets/images/catalog/lembrancinha-natal-01.jpg",
    images: [
      "assets/images/catalog/lembrancinha-natal-01.jpg",
      "assets/images/catalog/lembrancinha-natal-02.jpg",
      "assets/images/catalog/lembrancinha-natal-03.jpg",
      "assets/images/catalog/lembrancinha-natal-04.jpg"
    ],
    variants: [
      { id: "kit-5", label: "Kit com 5 unidades", price: 42.45 },
      { id: "kit-10", label: "Kit com 10 unidades", price: 79.9 },
      { id: "kit-15", label: "Kit com 15 unidades", price: 112.35 }
    ],
    discount: "-19%",
    summary: "Kits de 5, 10 ou 15 · escolha o card e a moldura.",
    details: [
      "Kit com 5 unidades: R$ 42,45 (R$ 8,49 cada).\nKit com 10 unidades: R$ 79,90 (R$ 7,99 cada).\nKit com 15 unidades: R$ 112,35 (R$ 7,49 cada).",
      "Escolha entre 5 modelos de card e 5 modelos de moldura para montar uma combinação exclusiva.",
      "Cada unidade acompanha saquinho plástico e lacinho, ou pode ser preparada para colocar direto na árvore."
    ]
  },
  "enfeite-natal": {
    name: "Enfeite de Natal com bóton personalizado",
    category: "Edição Natal",
    oldPrice: "R$ 62,45",
    price: "R$ 52,45",
    image: "assets/images/catalog/enfeite-natal-boton-01.jpg",
    images: [
      "assets/images/catalog/enfeite-natal-boton-01.jpg",
      "assets/images/catalog/enfeite-natal-boton-02.jpg",
      "assets/images/catalog/enfeite-natal-boton-03.jpg",
      "assets/images/catalog/enfeite-natal-boton-04.jpg"
    ],
    variants: [
      { id: "kit-5", label: "Kit com 5 unidades", price: 52.45 },
      { id: "kit-10", label: "Kit com 10 unidades", price: 99.9 },
      { id: "kit-15", label: "Kit com 15 unidades", price: 142.35 },
      { id: "kit-20", label: "Kit com 20 unidades", price: 179.8 }
    ],
    discount: "-16%",
    summary: "Kits de 5, 10, 15 ou 20 enfeites personalizados.",
    details: [
      "Kit com 5 unidades: R$ 52,45 (R$ 10,49 cada).\nKit com 10 unidades: R$ 99,90 (R$ 9,99 cada).\nKit com 15 unidades: R$ 142,35 (R$ 9,49 cada).\nKit com 20 unidades: R$ 179,80 (R$ 8,99 cada).",
      "Um enfeite personalizado para colocar na árvore e reencontrar, todos os anos, um pedacinho especial da sua história."
    ]
  },
  "mosaico-magnetico": {
    name: "Mosaico magnético",
    category: "Foto ímãs quadrado",
    oldPrice: "R$ 80,00",
    price: "R$ 68,40",
    image: "assets/images/catalog/mosaico-magnetico.jpg",
    variants: [
      { id: "mosaico-6", label: "Mosaico com 6 peças", price: 68.4 }
    ],
    discount: "-14%",
    summary: "Sua fotografia transformada em 6 peças magnéticas.",
    details: [
      "Composição personalizada com 6 peças magnéticas.",
      "Cada ímã forma uma parte da imagem, criando um mosaico afetivo para decorar a geladeira e manter seus momentos especiais sempre à vista."
    ]
  },
  "foto-ima-quadrado": {
    name: "Foto ímã quadrado",
    category: "Foto ímãs quadrado",
    oldPrice: "R$ 15,90",
    price: "R$ 12,90",
    image: "assets/images/catalog/foto-ima-quadrado-01.jpg",
    images: [
      "assets/images/catalog/foto-ima-quadrado-01.jpg",
      "assets/images/catalog/foto-ima-quadrado-02.jpg"
    ],
    variants: [
      { id: "unidade", label: "1 unidade", price: 12.9 },
      { id: "kit-4", label: "Kit com 4 unidades", price: 47.6 },
      { id: "kit-6", label: "Kit com 6 unidades", price: 68.4 },
      { id: "kit-8", label: "Kit com 8 unidades", price: 87.2 },
      { id: "kit-10", label: "Kit com 10 unidades", price: 104 },
      { id: "kit-12", label: "Kit com 12 unidades", price: 118.8 }
    ],
    discount: "-19%",
    summary: "Unidade ou kits com até 12 ímãs personalizados.",
    details: [
      "Valor da unidade: R$ 12,90.",
      "Kit com 4 unidades: R$ 47,60 (R$ 11,90 cada).\nKit com 6 unidades: R$ 68,40 (R$ 11,40 cada).\nKit com 8 unidades: R$ 87,20 (R$ 10,90 cada).\nKit com 10 unidades: R$ 104,00 (R$ 10,40 cada).\nKit com 12 unidades: R$ 118,80 (R$ 9,99 cada).",
      "Foto ímãs quadrados personalizados com suas melhores fotos, ideais para eternizar momentos, presentear ou decorar sua geladeira."
    ]
  },
  "enfeite-natal-ima": {
    name: "Enfeite de Natal com ímã personalizado",
    category: "Edição Natal",
    price: "R$ 19,90",
    image: "assets/images/catalog/enfeite-natal-ima-01.jpg",
    images: [
      "assets/images/catalog/enfeite-natal-ima-01.jpg",
      "assets/images/catalog/enfeite-natal-ima-02.jpg",
      "assets/images/catalog/enfeite-natal-ima-03.jpg"
    ],
    variants: [
      { id: "unidade", label: "1 unidade", price: 19.9 },
      { id: "kit-3", label: "Kit com 3 unidades", price: 53.9 }
    ],
    summary: "Unidade por R$ 19,90 ou kit com 3 por R$ 53,90.",
    details: [
      "Valor da unidade: R$ 19,90.",
      "Kit com 3 unidades: R$ 53,90.",
      "Enfeite natalino personalizado com foto ímã para guardar suas melhores lembranças na decoração de Natal."
    ]
  },
  "treno-natal-imas": {
    name: "Trenó de Natal com ímã personalizado",
    category: "Edição Natal",
    price: "R$ 65,70",
    image: "assets/images/catalog/treno-natal-imas.png",
    variants: [
      { id: "treno-3-imas", label: "Trenó + 3 foto ímãs", price: 65.7 }
    ],
    summary: "Acompanha o trenó e 3 foto ímãs personalizados.",
    details: [
      "Acompanha o trenó de Natal + 3 foto ímãs personalizados.",
      "Uma composição natalina especial para reunir três lembranças e decorar a casa com afeto."
    ]
  },
  "guirlanda-natal-imas": {
    name: "Guirlanda de Natal com ímãs personalizados",
    category: "Edição Natal",
    price: "R$ 109,90",
    image: "assets/images/catalog/guirlanda-natal-imas.png",
    variants: [
      { id: "guirlanda-6-imas", label: "Guirlanda + 6 foto ímãs", price: 109.9 }
    ],
    summary: "Acompanha a guirlanda e 6 foto ímãs personalizados.",
    details: [
      "Acompanha a guirlanda de Natal + 6 foto ímãs personalizados.",
      "Uma peça afetiva para reunir seis momentos especiais e transformar a decoração natalina em uma coleção de memórias."
    ]
  }
};

const searchInput = document.querySelector("#catalog-search");
const filterButtons = [...document.querySelectorAll(".filter-chip")];
const productCards = [...document.querySelectorAll(".product-card")];
const emptyState = document.querySelector("#empty-state");
const clearFiltersButton = document.querySelector("#clear-filters");
const dialog = document.querySelector("#product-dialog");
const dialogClose = dialog.querySelector(".dialog-close");
const imageLightbox = document.querySelector("#image-lightbox");
const imageLightboxContent = document.querySelector("#image-lightbox-content");
const imageLightboxClose = imageLightbox.querySelector(".image-lightbox__close");
const imageLightboxPrevious = document.querySelector("#image-lightbox-previous");
const imageLightboxNext = document.querySelector("#image-lightbox-next");
const imageLightboxCounter = document.querySelector("#image-lightbox-counter");
const dialogImage = document.querySelector("#dialog-image");
const dialogImageButton = document.querySelector("#dialog-image-button");
const dialogGalleryPrevious = document.querySelector("#dialog-gallery-previous");
const dialogGalleryNext = document.querySelector("#dialog-gallery-next");
const dialogGalleryCounter = document.querySelector("#dialog-gallery-counter");
const headerSearchButton = document.querySelector("#header-search-button");
const headerSearchPanel = document.querySelector("#header-search-panel");
const headerSearchInput = document.querySelector("#header-search-input");
const headerSearchClose = document.querySelector(".header-search-close");
const productGrid = document.querySelector("#product-grid");
const cartButton = document.querySelector("#cart-button");
const cartCount = document.querySelector("#cart-count");
const cartDialog = document.querySelector("#cart-dialog");
const cartDialogClose = cartDialog.querySelector(".cart-dialog__close");
const cartItems = document.querySelector("#cart-items");
const cartEmpty = document.querySelector("#cart-empty");
const cartSummary = document.querySelector("#cart-summary");
const cartTotal = document.querySelector("#cart-total");
const cartCheckout = document.querySelector("#cart-checkout");
const clearCartButton = document.querySelector("#clear-cart");
const cartToast = document.querySelector("#cart-toast");
const variantDialog = document.querySelector("#variant-dialog");
const variantDialogClose = variantDialog.querySelector(".variant-dialog__close");
const variantDialogImage = document.querySelector("#variant-dialog-image");
const variantDialogTitle = document.querySelector("#variant-dialog-title");
const variantForm = document.querySelector("#variant-form");
const variantSelect = document.querySelector("#variant-select");
const variantCartQuantity = document.querySelector("#variant-cart-quantity");
const variantQuantityDecrease = document.querySelector("#variant-quantity-decrease");
const variantQuantityIncrease = document.querySelector("#variant-quantity-increase");
const dialogVariantSelect = document.querySelector("#dialog-variant-select");
const dialogAddCart = document.querySelector("#dialog-add-cart");
let activeCategory = "todos";
let lastTrigger = null;
let lastImageTrigger = null;
let lastCartTrigger = null;
let lastVariantTrigger = null;
let currentVariantProductId = null;
let cartToastTimer = null;
let dialogGalleryImages = [];
let dialogGalleryIndex = 0;
let lightboxImages = [];
let lightboxIndex = 0;
let lightboxAlt = "";
const dialogScrollHints = new Map();

const CART_STORAGE_KEY = "momentus-cart-v1";
let cart = loadCart();

function refreshDialogScrollHint(targetDialog) {
  const hint = dialogScrollHints.get(targetDialog);
  if (!hint) return;

  const remainingScroll = targetDialog.scrollHeight - targetDialog.clientHeight - targetDialog.scrollTop;
  const shouldShow = targetDialog.open && remainingScroll > 18;
  hint.hidden = !shouldShow;
  if (!shouldShow) return;

  const dialogBounds = targetDialog.getBoundingClientRect();
  const stickyFooter = targetDialog.querySelector(".cart-summary:not([hidden])");
  const footerOffset = stickyFooter?.offsetHeight || 0;
  hint.style.left = `${dialogBounds.left + (dialogBounds.width / 2)}px`;
  hint.style.top = `${Math.max(dialogBounds.top + 72, dialogBounds.bottom - footerOffset - 64)}px`;
}

function addDialogScrollHint(targetDialog) {
  const hint = document.createElement("button");
  hint.className = "dialog-scroll-hint";
  hint.type = "button";
  hint.hidden = true;
  hint.setAttribute("aria-label", "Rolar para ver mais informações");
  hint.title = "Role para ver mais";
  hint.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"></path></svg>`;
  targetDialog.append(hint);
  dialogScrollHints.set(targetDialog, hint);

  hint.addEventListener("click", () => {
    targetDialog.scrollBy({
      top: Math.max(220, targetDialog.clientHeight * 0.65),
      behavior: "smooth"
    });
  });
  targetDialog.addEventListener("scroll", () => refreshDialogScrollHint(targetDialog), { passive: true });
  targetDialog.addEventListener("close", () => {
    hint.hidden = true;
  });
}

[dialog, variantDialog, cartDialog].forEach(addDialogScrollHint);
window.addEventListener("resize", () => {
  dialogScrollHints.forEach((hint, targetDialog) => refreshDialogScrollHint(targetDialog));
});

function normalizeText(value) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

const cartIcon = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3h2l2.1 10.2a2 2 0 0 0 2 1.6h7.8a2 2 0 0 0 1.9-1.4L21 7H6"></path><circle cx="9.5" cy="19" r="1.25"></circle><circle cx="17.5" cy="19" r="1.25"></circle></svg>`;

const currencyFormatter = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL"
});

function formatCurrency(value) {
  return currencyFormatter.format(value);
}

function getProductImages(product) {
  return product.images?.length ? product.images : [product.image];
}

function renderDialogGallery() {
  const src = dialogGalleryImages[dialogGalleryIndex];
  const product = products[dialog.dataset.productId];
  if (!src || !product) return;

  dialogImage.src = src;
  dialogImage.alt = `${product.name} — imagem ${dialogGalleryIndex + 1} de ${dialogGalleryImages.length}`;
  dialogImageButton.setAttribute("aria-label", `Ampliar imagem ${dialogGalleryIndex + 1} de ${product.name}`);
  const hasMultipleImages = dialogGalleryImages.length > 1;
  dialogGalleryPrevious.hidden = !hasMultipleImages;
  dialogGalleryNext.hidden = !hasMultipleImages;
  dialogGalleryCounter.hidden = !hasMultipleImages;
  dialogGalleryCounter.textContent = `${dialogGalleryIndex + 1} / ${dialogGalleryImages.length}`;
}

function changeDialogGalleryImage(step) {
  dialogGalleryIndex = (dialogGalleryIndex + step + dialogGalleryImages.length) % dialogGalleryImages.length;
  renderDialogGallery();
}

function loadCart() {
  try {
    const savedCart = JSON.parse(localStorage.getItem(CART_STORAGE_KEY) || "[]");
    if (!Array.isArray(savedCart)) return [];
    return savedCart.filter((item) => {
      const product = products[item.productId];
      const variantExists = product?.variants?.some((variant) => variant.id === item.variantId);
      return variantExists && Number.isInteger(item.quantity) && item.quantity > 0;
    });
  } catch {
    return [];
  }
}

function saveCart() {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  } catch {
    // O carrinho continua funcional durante a sessão mesmo sem armazenamento local.
  }
}

function getVariant(productId, variantId) {
  return products[productId]?.variants?.find((variant) => variant.id === variantId);
}

function populateVariantSelect(select, product) {
  select.replaceChildren(...product.variants.map((variant) => {
    const option = document.createElement("option");
    option.value = variant.id;
    option.textContent = `${variant.label} — ${formatCurrency(variant.price)}`;
    return option;
  }));
}

function showCartToast(message) {
  clearTimeout(cartToastTimer);
  cartToast.textContent = message;
  cartToast.hidden = false;
  cartToastTimer = setTimeout(() => {
    cartToast.hidden = true;
  }, 2600);
}

function addToCart(productId, variantId, quantity = 1) {
  const product = products[productId];
  const variant = getVariant(productId, variantId);
  const safeQuantity = Math.max(1, Math.min(99, Number.parseInt(quantity, 10) || 1));
  if (!product || !variant) return;

  const existingItem = cart.find((item) => item.productId === productId && item.variantId === variantId);
  if (existingItem) {
    existingItem.quantity = Math.min(99, existingItem.quantity + safeQuantity);
  } else {
    cart.push({ productId, variantId, quantity: safeQuantity });
  }

  saveCart();
  renderCart();
  showCartToast(`${product.name} adicionado ao carrinho.`);
}

function changeCartQuantity(productId, variantId, change) {
  const item = cart.find((entry) => entry.productId === productId && entry.variantId === variantId);
  if (!item) return;
  item.quantity = Math.max(1, Math.min(99, item.quantity + change));
  saveCart();
  renderCart();
}

function removeCartItem(productId, variantId) {
  cart = cart.filter((item) => item.productId !== productId || item.variantId !== variantId);
  saveCart();
  renderCart();
}

function buildWhatsAppOrder(total) {
  const lines = cart.map((item, index) => {
    const product = products[item.productId];
    const variant = getVariant(item.productId, item.variantId);
    const subtotal = variant.price * item.quantity;
    return `${index + 1}. ${product.name}\n   Opção: ${variant.label}\n   Quantidade: ${item.quantity}\n   Subtotal: ${formatCurrency(subtotal)}`;
  });

  return [
    "Olá! Quero fazer este pedido na Momentus:",
    "",
    ...lines.flatMap((line) => [line, ""]),
    `Total do pedido: ${formatCurrency(total)}`,
    "",
    "Podemos confirmar a disponibilidade e os detalhes da personalização?"
  ].join("\n");
}

function buildWhatsAppProductOrder(productId, variantId) {
  const product = products[productId];
  const variant = getVariant(productId, variantId);
  if (!product || !variant) return "Olá! Quero fazer um pedido na Momentus.";

  return [
    "Olá! Quero fazer este pedido na Momentus:",
    "",
    `1. ${product.name}`,
    `   Opção: ${variant.label}`,
    "   Quantidade: 1",
    `   Subtotal: ${formatCurrency(variant.price)}`,
    "",
    `Total do pedido: ${formatCurrency(variant.price)}`,
    "",
    "Podemos confirmar a disponibilidade e os detalhes da personalização?"
  ].join("\n");
}

function updateDialogWhatsAppLink() {
  const productId = dialog.dataset.productId;
  if (!productId) return;
  const message = buildWhatsAppProductOrder(productId, dialogVariantSelect.value);
  dialog.querySelector("#dialog-whatsapp").href = `https://wa.me/5581971176297?text=${encodeURIComponent(message)}`;
}

function renderCart() {
  const itemCount = cart.reduce((total, item) => total + item.quantity, 0);
  const hasItems = cart.length > 0;
  cartCount.textContent = String(itemCount);
  cartCount.hidden = !hasItems;
  cartButton.setAttribute("aria-label", hasItems
    ? `Abrir carrinho, ${itemCount} ${itemCount === 1 ? "item" : "itens"}`
    : "Abrir carrinho vazio");
  cartEmpty.hidden = hasItems;
  cartItems.hidden = !hasItems;
  cartSummary.hidden = !hasItems;

  if (!hasItems) {
    cartItems.replaceChildren();
    cartTotal.textContent = formatCurrency(0);
    cartCheckout.href = "https://wa.me/5581971176297";
    requestAnimationFrame(() => refreshDialogScrollHint(cartDialog));
    return;
  }

  let total = 0;
  const itemElements = cart.map((item) => {
    const product = products[item.productId];
    const variant = getVariant(item.productId, item.variantId);
    const subtotal = variant.price * item.quantity;
    total += subtotal;

    const article = document.createElement("article");
    article.className = "cart-item";

    const image = document.createElement("img");
    image.src = product.image;
    image.alt = "";
    image.width = 88;
    image.height = 88;

    const information = document.createElement("div");
    information.className = "cart-item__information";
    const name = document.createElement("strong");
    name.textContent = product.name;
    const variantLabel = document.createElement("span");
    variantLabel.textContent = variant.label;
    const unitPrice = document.createElement("small");
    unitPrice.textContent = `${formatCurrency(variant.price)} por item selecionado`;
    information.append(name, variantLabel, unitPrice);

    const quantityControls = document.createElement("div");
    quantityControls.className = "cart-item__quantity";
    const decrease = document.createElement("button");
    decrease.type = "button";
    decrease.textContent = "−";
    decrease.disabled = item.quantity === 1;
    decrease.setAttribute("aria-label", `Diminuir quantidade de ${product.name}`);
    const quantity = document.createElement("span");
    quantity.textContent = String(item.quantity);
    quantity.setAttribute("aria-label", `Quantidade: ${item.quantity}`);
    const increase = document.createElement("button");
    increase.type = "button";
    increase.textContent = "+";
    increase.disabled = item.quantity === 99;
    increase.setAttribute("aria-label", `Aumentar quantidade de ${product.name}`);
    decrease.addEventListener("click", () => changeCartQuantity(item.productId, item.variantId, -1));
    increase.addEventListener("click", () => changeCartQuantity(item.productId, item.variantId, 1));
    quantityControls.append(decrease, quantity, increase);

    const itemFooter = document.createElement("div");
    itemFooter.className = "cart-item__footer";
    const subtotalElement = document.createElement("strong");
    subtotalElement.textContent = formatCurrency(subtotal);
    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.textContent = "Remover";
    removeButton.addEventListener("click", () => removeCartItem(item.productId, item.variantId));
    itemFooter.append(quantityControls, subtotalElement, removeButton);

    article.append(image, information, itemFooter);
    return article;
  });

  cartItems.replaceChildren(...itemElements);
  cartTotal.textContent = formatCurrency(total);
  cartCheckout.href = `https://wa.me/5581971176297?text=${encodeURIComponent(buildWhatsAppOrder(total))}`;
  requestAnimationFrame(() => refreshDialogScrollHint(cartDialog));
}

productCards.forEach((card) => {
  const productId = card.querySelector("[data-product]")?.dataset.product;
  const product = products[productId];
  const detailsButton = card.querySelector(".details-button");
  if (!product || !detailsButton) return;

  card.querySelector("h3").textContent = product.name;
  card.querySelector(".product-card__category").textContent = product.category;
  const imageButton = card.querySelector(".product-card__image");
  imageButton.setAttribute("aria-label", `Ampliar imagem de ${product.name}`);

  const addCartButton = document.createElement("button");
  addCartButton.className = "product-card__cart";
  addCartButton.type = "button";
  addCartButton.setAttribute("aria-label", `Escolher quantidade e adicionar ${product.name} ao carrinho`);
  addCartButton.innerHTML = cartIcon;
  addCartButton.addEventListener("click", () => openVariantPicker(productId, addCartButton));
  imageButton.after(addCartButton);

  const summary = document.createElement("p");
  summary.className = "product-card__summary";
  summary.textContent = product.summary;
  detailsButton.before(summary);
});

function updateCatalog() {
  const term = normalizeText(searchInput.value);
  let visibleProducts = 0;

  productCards.forEach((card) => {
    const matchesCategory = activeCategory === "todos"
      || card.dataset.category === activeCategory;
    const matchesSearch = !term || normalizeText(card.dataset.search).includes(term);
    const isVisible = matchesCategory && matchesSearch;
    card.hidden = !isVisible;
    visibleProducts += Number(isVisible);
  });

  emptyState.hidden = visibleProducts !== 0;
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeCategory = button.dataset.filter;
    filterButtons.forEach((item) => {
      const isActive = item === button;
      item.classList.toggle("is-active", isActive);
      item.setAttribute("aria-pressed", String(isActive));
    });
    updateCatalog();
  });
});

searchInput.addEventListener("input", () => {
  headerSearchInput.value = searchInput.value;
  updateCatalog();
});

headerSearchButton.addEventListener("click", () => {
  const willOpen = headerSearchPanel.hidden;
  headerSearchPanel.hidden = !willOpen;
  headerSearchButton.setAttribute("aria-expanded", String(willOpen));

  if (willOpen) {
    headerSearchInput.value = searchInput.value;
    requestAnimationFrame(() => headerSearchInput.focus());
  } else {
    headerSearchButton.focus();
  }
});

headerSearchInput.addEventListener("input", () => {
  searchInput.value = headerSearchInput.value;
  updateCatalog();
});

headerSearchPanel.addEventListener("submit", (event) => {
  event.preventDefault();
  headerSearchPanel.hidden = true;
  headerSearchButton.setAttribute("aria-expanded", "false");
  productGrid.scrollIntoView({ behavior: "smooth", block: "start" });
});

headerSearchClose.addEventListener("click", () => {
  headerSearchPanel.hidden = true;
  headerSearchButton.setAttribute("aria-expanded", "false");
  headerSearchButton.focus();
});

headerSearchPanel.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    headerSearchClose.click();
  }
});

clearFiltersButton.addEventListener("click", () => {
  searchInput.value = "";
  headerSearchInput.value = "";
  activeCategory = "todos";
  filterButtons.forEach((button) => {
    const isActive = button.dataset.filter === "todos";
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
  updateCatalog();
  headerSearchButton.focus();
});

function openVariantPicker(productId, trigger) {
  const product = products[productId];
  if (!product) return;

  currentVariantProductId = productId;
  lastVariantTrigger = trigger;
  variantDialogImage.src = product.image;
  variantDialogImage.alt = product.name;
  variantDialogTitle.textContent = product.name;
  populateVariantSelect(variantSelect, product);
  variantCartQuantity.value = "1";

  if (history.state?.catalogOverlay !== "variant") {
    history.pushState({ ...history.state, catalogOverlay: "variant" }, "", window.location.href);
  }
  variantDialog.showModal();
  requestAnimationFrame(() => {
    refreshDialogScrollHint(variantDialog);
    variantSelect.focus();
  });
}

function closeVariantDialog(fromHistory = false) {
  if (!fromHistory && history.state?.catalogOverlay === "variant") {
    history.back();
    return;
  }
  if (variantDialog.open) variantDialog.close();
  lastVariantTrigger?.focus();
}

function adjustVariantQuantity(change) {
  const current = Number.parseInt(variantCartQuantity.value, 10) || 1;
  variantCartQuantity.value = String(Math.max(1, Math.min(99, current + change)));
}

variantQuantityDecrease.addEventListener("click", () => adjustVariantQuantity(-1));
variantQuantityIncrease.addEventListener("click", () => adjustVariantQuantity(1));
variantCartQuantity.addEventListener("change", () => adjustVariantQuantity(0));
variantForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!currentVariantProductId) return;
  addToCart(currentVariantProductId, variantSelect.value, variantCartQuantity.value);
  closeVariantDialog();
});
variantDialogClose.addEventListener("click", () => closeVariantDialog());
variantDialog.addEventListener("click", (event) => {
  if (event.target === variantDialog) closeVariantDialog();
});
variantDialog.addEventListener("cancel", (event) => {
  event.preventDefault();
  closeVariantDialog();
});

function openCart(trigger) {
  lastCartTrigger = trigger;
  renderCart();
  if (history.state?.catalogOverlay !== "cart") {
    history.pushState({ ...history.state, catalogOverlay: "cart" }, "", window.location.href);
  }
  cartDialog.showModal();
  requestAnimationFrame(() => refreshDialogScrollHint(cartDialog));
}

function closeCart(fromHistory = false) {
  if (!fromHistory && history.state?.catalogOverlay === "cart") {
    history.back();
    return;
  }
  if (cartDialog.open) cartDialog.close();
  lastCartTrigger?.focus();
}

cartButton.addEventListener("click", () => openCart(cartButton));
cartDialogClose.addEventListener("click", () => closeCart());
cartDialog.addEventListener("click", (event) => {
  if (event.target === cartDialog) closeCart();
});
cartDialog.addEventListener("cancel", (event) => {
  event.preventDefault();
  closeCart();
});
clearCartButton.addEventListener("click", () => {
  cart = [];
  saveCart();
  renderCart();
  showCartToast("Carrinho limpo.");
});

dialogAddCart.addEventListener("click", () => {
  const productId = dialog.dataset.productId;
  if (!productId) return;
  addToCart(productId, dialogVariantSelect.value, 1);
  const label = dialogAddCart.querySelector("span");
  label.textContent = "Adicionado ao carrinho";
  dialogAddCart.classList.add("is-added");
  setTimeout(() => {
    label.textContent = "Adicionar ao carrinho";
    dialogAddCart.classList.remove("is-added");
  }, 1600);
});
dialogVariantSelect.addEventListener("change", updateDialogWhatsAppLink);

function openProduct(productId, trigger, replaceCurrent = false) {
  const product = products[productId];
  if (!product) return;

  const isReplacing = replaceCurrent && dialog.open;
  if (isReplacing) dialog.close();
  if (!dialog.open && !isReplacing) lastTrigger = trigger;
  dialog.dataset.productId = productId;
  dialogGalleryImages = getProductImages(product);
  dialogGalleryIndex = 0;
  renderDialogGallery();
  dialog.querySelector("#dialog-category").textContent = product.category;
  dialog.querySelector("#dialog-title").textContent = product.name;
  dialog.querySelector("#dialog-price").innerHTML = `${product.oldPrice ? `<del>${product.oldPrice}</del>` : ""}<strong>${product.price}</strong>${product.discount ? `<span class="dialog-discount">${product.discount}</span>` : ""}`;
  populateVariantSelect(dialogVariantSelect, product);
  updateDialogWhatsAppLink();

  const detailsContainer = dialog.querySelector("#dialog-details");
  detailsContainer.replaceChildren(...product.details.map((detail) => {
    const paragraph = document.createElement("p");
    paragraph.textContent = detail;
    return paragraph;
  }));

  const productIds = Object.keys(products);
  const currentIndex = productIds.indexOf(productId);
  const relatedIds = [...productIds.slice(currentIndex + 1), ...productIds.slice(0, currentIndex)].slice(0, 4);
  const relatedContainer = dialog.querySelector("#dialog-related-products");
  relatedContainer.replaceChildren(...relatedIds.map((relatedId) => {
    const relatedProduct = products[relatedId];
    const relatedCard = document.createElement("article");
    relatedCard.className = "related-product";

    const imageButton = document.createElement("button");
    imageButton.className = "related-product__image";
    imageButton.type = "button";
    imageButton.setAttribute("aria-label", `Ampliar imagem de ${relatedProduct.name}`);

    const image = document.createElement("img");
    image.src = relatedProduct.image;
    image.alt = relatedProduct.name;
    image.width = 240;
    image.height = 240;
    imageButton.append(image);

    const name = document.createElement("strong");
    name.className = "related-product__name";
    name.textContent = relatedProduct.name;

    const price = document.createElement("span");
    price.className = "related-product__price";
    price.textContent = relatedProduct.price;

    const actions = document.createElement("div");
    actions.className = "related-product__actions";

    const detailsButton = document.createElement("button");
    detailsButton.className = "related-product__details";
    detailsButton.type = "button";
    detailsButton.textContent = "Ver detalhes";

    const relatedCartButton = document.createElement("button");
    relatedCartButton.className = "related-product__cart";
    relatedCartButton.type = "button";
    relatedCartButton.setAttribute("aria-label", `Escolher quantidade e adicionar ${relatedProduct.name} ao carrinho`);
    relatedCartButton.innerHTML = cartIcon;

    detailsButton.addEventListener("click", () => openProduct(relatedId, detailsButton, true));
    relatedCartButton.addEventListener("click", () => openVariantPicker(relatedId, relatedCartButton));
    imageButton.addEventListener("click", () => openImageLightbox(getProductImages(relatedProduct), relatedProduct.name, imageButton));
    actions.append(detailsButton, relatedCartButton);
    relatedCard.append(imageButton, name, price, actions);
    return relatedCard;
  }));

  dialog.scrollTop = 0;
  if (!dialog.open) {
    if (!isReplacing && history.state?.catalogOverlay !== "product") {
      history.pushState({ ...history.state, catalogOverlay: "product" }, "", window.location.href);
    }
    dialog.showModal();
  }
  requestAnimationFrame(() => refreshDialogScrollHint(dialog));
}

document.querySelectorAll(".details-button[data-product]").forEach((button) => {
  button.addEventListener("click", () => openProduct(button.dataset.product, button));
});

function renderImageLightbox() {
  imageLightboxContent.src = lightboxImages[lightboxIndex];
  imageLightboxContent.alt = `${lightboxAlt} — imagem ${lightboxIndex + 1} de ${lightboxImages.length}`;
  const hasMultipleImages = lightboxImages.length > 1;
  imageLightboxPrevious.hidden = !hasMultipleImages;
  imageLightboxNext.hidden = !hasMultipleImages;
  imageLightboxCounter.hidden = !hasMultipleImages;
  imageLightboxCounter.textContent = `${lightboxIndex + 1} / ${lightboxImages.length}`;
}

function changeLightboxImage(step) {
  lightboxIndex = (lightboxIndex + step + lightboxImages.length) % lightboxImages.length;
  renderImageLightbox();
}

function openImageLightbox(images, alt, trigger, startIndex = 0) {
  lastImageTrigger = trigger;
  lightboxImages = Array.isArray(images) ? images : [images];
  lightboxIndex = Math.min(Math.max(startIndex, 0), lightboxImages.length - 1);
  lightboxAlt = alt;
  renderImageLightbox();
  if (history.state?.catalogOverlay !== "image") {
    history.pushState({ ...history.state, catalogOverlay: "image" }, "", window.location.href);
  }
  imageLightbox.showModal();
}

document.querySelectorAll(".product-card__image[data-product]").forEach((button) => {
  const product = products[button.dataset.product];
  button.addEventListener("click", () => openImageLightbox(getProductImages(product), product.name, button));
});

dialogGalleryPrevious.addEventListener("click", () => changeDialogGalleryImage(-1));
dialogGalleryNext.addEventListener("click", () => changeDialogGalleryImage(1));
dialogImageButton.addEventListener("click", () => {
  const product = products[dialog.dataset.productId];
  if (product) openImageLightbox(dialogGalleryImages, product.name, dialogImageButton, dialogGalleryIndex);
});

imageLightboxPrevious.addEventListener("click", () => changeLightboxImage(-1));
imageLightboxNext.addEventListener("click", () => changeLightboxImage(1));

imageLightbox.addEventListener("keydown", (event) => {
  if (lightboxImages.length < 2) return;
  if (event.key === "ArrowLeft") changeLightboxImage(-1);
  if (event.key === "ArrowRight") changeLightboxImage(1);
});

dialog.addEventListener("keydown", (event) => {
  if (imageLightbox.open || dialogGalleryImages.length < 2) return;
  if (event.key === "ArrowLeft") changeDialogGalleryImage(-1);
  if (event.key === "ArrowRight") changeDialogGalleryImage(1);
});

function closeImageLightbox(fromHistory = false) {
  if (!fromHistory && history.state?.catalogOverlay === "image") {
    history.back();
    return;
  }
  if (imageLightbox.open) imageLightbox.close();
  lastImageTrigger?.focus();
}

imageLightboxClose.addEventListener("click", () => closeImageLightbox());
imageLightbox.addEventListener("click", (event) => {
  if (event.target === imageLightbox) closeImageLightbox();
});

imageLightbox.addEventListener("cancel", (event) => {
  event.preventDefault();
  closeImageLightbox();
});

function closeDialog(fromHistory = false) {
  if (!fromHistory && history.state?.catalogOverlay === "product") {
    history.back();
    return;
  }
  if (dialog.open) dialog.close();
  lastTrigger?.focus();
}

dialogClose.addEventListener("click", () => closeDialog());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) closeDialog();
});

dialog.addEventListener("cancel", (event) => {
  event.preventDefault();
  closeDialog();
});

window.addEventListener("popstate", (event) => {
  if (variantDialog.open && event.state?.catalogOverlay !== "variant") {
    closeVariantDialog(true);
    return;
  }

  if (cartDialog.open && event.state?.catalogOverlay !== "cart") {
    closeCart(true);
    return;
  }

  if (imageLightbox.open && event.state?.catalogOverlay !== "image") {
    closeImageLightbox(true);
    return;
  }

  if (dialog.open && event.state?.catalogOverlay !== "product") {
    closeDialog(true);
  }
});

renderCart();
