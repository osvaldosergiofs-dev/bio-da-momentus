const productsPageCards = [...document.querySelectorAll("#product-grid .product-card")];
const productsPageGrid = document.querySelector("#product-grid");
const productsPageSearch = document.querySelector("#catalog-search");
const productsHeaderSearch = document.querySelector("#header-search-input");
const productsEmptyState = document.querySelector("#empty-state");
const productsCategoryButtons = [...document.querySelectorAll(".products-filters .filter-chip[data-filter]")];
const promotionsFilter = document.querySelector("#promotions-filter");
const minimumPriceInput = document.querySelector("#minimum-price");
const maximumPriceInput = document.querySelector("#maximum-price");
const applyPriceFilterButton = document.querySelector("#apply-price-filter");
const productsClearFilters = document.querySelector("#products-clear-filters");
const productsEmptyClear = document.querySelector("#clear-filters");
const productsSort = document.querySelector("#products-sort");
const productsFilters = document.querySelector("#products-filters");
const productsFilterToggle = document.querySelector("#products-filter-toggle");
const productsFilterClose = document.querySelector("#products-filters-close");
const productsFilterBackdrop = document.querySelector("#products-filter-backdrop");

let selectedProductsCategory = "todos";
let promotionOnly = false;
let appliedMinimumPrice = null;
let appliedMaximumPrice = null;

function parseProductPrice(text) {
  return Number(text.replace(/[^\d,]/g, "").replace(",", ".")) || 0;
}

function normalizeProductText(value) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

const productsPageMetadata = new Map(productsPageCards.map((card, index) => {
  const productId = card.querySelector("[data-product]")?.dataset.product || "";
  const name = card.querySelector("h3")?.textContent.trim() || "";
  const price = parseProductPrice(card.querySelector(".product-card__price strong")?.textContent || "0");
  const discount = Math.abs(Number(card.querySelector(".sale-badge")?.textContent.replace(/[^\d]/g, "")) || 0);
  return [card, {
    productId,
    name,
    normalizedName: normalizeProductText(name),
    price,
    discount,
    originalIndex: index,
    hasPromotion: Boolean(card.querySelector(".sale-badge, .product-card__price del"))
  }];
}));

function matchesProductsCategory(card, metadata) {
  if (selectedProductsCategory === "todos") return true;
  if (selectedProductsCategory === "foto-redondo") return metadata.productId === "foto-ima-redondo";
  if (selectedProductsCategory === "foto-quadrado") {
    return card.dataset.category === "foto-imas" && metadata.productId !== "foto-ima-redondo";
  }
  return card.dataset.category === selectedProductsCategory;
}

function sortProducts() {
  const sortMode = productsSort.value;
  const sortedCards = [...productsPageCards].sort((firstCard, secondCard) => {
    const first = productsPageMetadata.get(firstCard);
    const second = productsPageMetadata.get(secondCard);

    if (sortMode === "novidades") return second.originalIndex - first.originalIndex;
    if (sortMode === "menor-preco") return first.price - second.price;
    if (sortMode === "maior-preco") return second.price - first.price;
    if (sortMode === "a-z") return first.name.localeCompare(second.name, "pt-BR");
    if (sortMode === "z-a") return second.name.localeCompare(first.name, "pt-BR");
    if (sortMode === "maior-desconto") return second.discount - first.discount || first.originalIndex - second.originalIndex;
    if (sortMode === "destaques") return Number(second.hasPromotion) - Number(first.hasPromotion) || first.originalIndex - second.originalIndex;
    return first.originalIndex - second.originalIndex;
  });

  productsPageGrid.append(...sortedCards);
}

function applyProductsPageFilters() {
  const searchTerm = normalizeProductText(productsPageSearch.value);
  let visibleProducts = 0;

  productsPageCards.forEach((card) => {
    const metadata = productsPageMetadata.get(card);
    const searchableText = normalizeProductText(`${card.dataset.search || ""} ${metadata.name}`);
    const matchesSearch = !searchTerm || searchableText.includes(searchTerm);
    const matchesCategory = matchesProductsCategory(card, metadata);
    const matchesPromotion = !promotionOnly || metadata.hasPromotion;
    const matchesMinimum = appliedMinimumPrice === null || metadata.price >= appliedMinimumPrice;
    const matchesMaximum = appliedMaximumPrice === null || metadata.price <= appliedMaximumPrice;
    const isVisible = matchesSearch && matchesCategory && matchesPromotion && matchesMinimum && matchesMaximum;
    card.hidden = !isVisible;
    visibleProducts += Number(isVisible);
  });

  productsEmptyState.hidden = visibleProducts > 0;
  sortProducts();
}

function setSelectedProductsCategory(category) {
  selectedProductsCategory = category;
  productsCategoryButtons.forEach((button) => {
    const isSelected = button.dataset.filter === category;
    button.classList.toggle("is-active", isSelected);
    button.setAttribute("aria-pressed", String(isSelected));
  });
}

function closeProductsFilters() {
  productsFilters.classList.remove("is-open");
  productsFilterBackdrop.hidden = true;
  productsFilterToggle.setAttribute("aria-expanded", "false");
  document.body.classList.remove("products-filter-open");
}

function openProductsFilters() {
  productsFilters.classList.add("is-open");
  productsFilterBackdrop.hidden = false;
  productsFilterToggle.setAttribute("aria-expanded", "true");
  document.body.classList.add("products-filter-open");
  productsFilterClose.focus();
}

function resetProductsFilters() {
  productsPageSearch.value = "";
  productsHeaderSearch.value = "";
  minimumPriceInput.value = "";
  maximumPriceInput.value = "";
  appliedMinimumPrice = null;
  appliedMaximumPrice = null;
  promotionOnly = false;
  promotionsFilter.classList.remove("is-active");
  promotionsFilter.setAttribute("aria-pressed", "false");
  document.querySelector("#brand-momentus").checked = false;
  productsSort.value = "relevantes";
  setSelectedProductsCategory("todos");
  applyProductsPageFilters();
}

productsCategoryButtons.forEach((button) => {
  button.addEventListener("click", () => {
    setSelectedProductsCategory(button.dataset.filter);
    applyProductsPageFilters();
  });
});

promotionsFilter.addEventListener("click", () => {
  promotionOnly = !promotionOnly;
  promotionsFilter.classList.toggle("is-active", promotionOnly);
  promotionsFilter.setAttribute("aria-pressed", String(promotionOnly));
  applyProductsPageFilters();
});

productsPageSearch.addEventListener("input", applyProductsPageFilters);
productsHeaderSearch.addEventListener("input", applyProductsPageFilters);
productsSort.addEventListener("change", applyProductsPageFilters);
applyPriceFilterButton.addEventListener("click", () => {
  appliedMinimumPrice = minimumPriceInput.value === "" ? null : Number(minimumPriceInput.value);
  appliedMaximumPrice = maximumPriceInput.value === "" ? null : Number(maximumPriceInput.value);
  applyProductsPageFilters();
  closeProductsFilters();
});

productsClearFilters.addEventListener("click", resetProductsFilters);
productsEmptyClear.addEventListener("click", resetProductsFilters);
productsFilterToggle.addEventListener("click", openProductsFilters);
productsFilterClose.addEventListener("click", closeProductsFilters);
productsFilterBackdrop.addEventListener("click", closeProductsFilters);

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && productsFilters.classList.contains("is-open")) closeProductsFilters();
});

window.addEventListener("resize", () => {
  if (window.matchMedia("(min-width: 56rem)").matches) closeProductsFilters();
});

applyProductsPageFilters();
