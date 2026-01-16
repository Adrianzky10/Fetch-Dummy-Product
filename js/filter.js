// DAERAH FILTER
const priceSelect = document.getElementById("filterPrice");
const categorySelect = document.getElementById("filterProduct");
priceSelect.addEventListener("change", applyFilters);
categorySelect.addEventListener("change", applyFilters);

let filteredProducts = [];

function applyFilters() {
  const selectedCategory = categorySelect.value;
  const priceFilter = priceSelect.value;

  let result = [...allProducts];

  // Filter kategori
  if (selectedCategory) {
    result = result.filter((p) => p.category === selectedCategory);
  }

  // Filter harga
  if (priceFilter === "terendah") {
    result.sort((a, b) => a.price - b.price);
  } else if (priceFilter === "tertinggi") {
    result.sort((a, b) => b.price - a.price);
  }

  // simpan hasil filter
  filteredProducts = result;

  // reset show more state
  currentIndex = 0;
  productGrid.innerHTML = "";

  // tampilkan 16 produk
  showMoreFiltered();
}

function showMoreFiltered() {
  const slice = filteredProducts.slice(
    currentIndex,
    currentIndex + productsPerLoad
  );

  let cardFilter = "";
  slice.forEach((card) => {
    cardFilter += createProductCard(
      card.images[0],
      card.title,
      card.description,
      card.rating,
      card.price
    );
  });

  productGrid.innerHTML += cardFilter;
  currentIndex += productsPerLoad;

  if (currentIndex >= filteredProducts.length) {
    showMoreBtn.style.display = "none";
  } else {
    showMoreBtn.style.display = "block";
  }
}
