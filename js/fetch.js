const searchForm = document.getElementById("searchForm");
const productGrid = document.querySelector(".product-grid");

function getImage(src) {
  return (
    src ||
    "https://upload.wikimedia.org/wikipedia/commons/1/14/No_Image_Available.jpg"
  );
}

function createProductCard(img, title, description, rating, price) {
  return `
        <div class="product-card" data-aos="fade-up" data-aos-duration="1500">
           <div class="product-img">
             <img
               src="${getImage(img)}"
               alt="Product Image"
             />
             <button class="wishlist-btn">
               <i class="fa-regular fa-heart"></i>
             </button>
           </div>

           <div class="product-info">
             <h4 class="product-title">${title}</h4>
             <p class="product-desc">
               ${description}
             </p>

             <div class="product-rating">
               ★
               <span>${rating}</span>
             </div>

             <div class="price-wrapper">
               <p class="product-price">$${price}</p>
               <button class="buy-btn">Beli Sekarang</button>
             </div>
           </div>
        </div>
    `;
}

searchForm.addEventListener("submit", async (e) => {
  const keyword = searchForm.elements.query.value.trim();
  e.preventDefault();
  if (!keyword) return;
  showMoreBtn.style.display = "none";
  productGrid.innerHTML = `<p>Sedang mencari product ${keyword}....</p>`;
  const url = `https://dummyjson.com/products/search?q=${encodeURIComponent(
    keyword
  )}`;

  try {
    const res = await fetch(url);
    const data = await res.json();
    hendleSearchResult(data.products);
    searchForm.elements.query.value = "";
  } catch (error) {
    console.log(error);
  }
});

function hendleSearchResult(data) {
  productGrid.innerHTML = "";
  if (data.length === 0) {
    showMoreBtn.style.display = "none";
    productGrid.innerHTML = `<p>Product Tidak Ditemukan....<p>`;
    return;
  } else if (data.length !== 0) {
    showMoreBtn.style.display = "block";
  }

  let cardProduct = "";

  data.forEach((item) => {
    cardProduct += createProductCard(
      item.images[0],
      item.title,
      item.description,
      item.rating,
      item.price
    );
  });

  productGrid.innerHTML = cardProduct;
}

function suffleArray(arr) {
  return arr.sort(() => Math.random() - 0.5);
}

let allProducts = [];
let currentIndex = 0;
let productsPerLoad = 16;

const showMoreBtn = document.getElementById("showMoreBtn");
showMoreBtn.addEventListener("click", () => {
  if (filteredProducts.length > 0) {
    showMoreFiltered();
  } else {
    showMoreProducts();
  }
});

async function loadDefaultProduct() {
  showMoreBtn.style.display = "none";
  productGrid.innerHTML = "<p>Loading products...</p>";
  const res = await fetch("https://dummyjson.com/products?limit=194");
  const data = await res.json();

  allProducts = suffleArray(data.products);
  console.log(allProducts);

  productGrid.innerHTML = "";
  showMoreProducts();
}

function showMoreProducts() {
  const slice = allProducts.slice(currentIndex, currentIndex + productsPerLoad);
  console.log(slice);

  let cardProduct = "";
  slice.forEach((item) => {
    cardProduct += createProductCard(
      item.images[0],
      item.title,
      item.description,
      item.rating,
      item.price
    );
  });

  productGrid.innerHTML += cardProduct;
  currentIndex += productsPerLoad;

  // Jika sudah habis, sembunyikan tombol
  if (currentIndex >= allProducts.length) {
    document.getElementById("showMoreBtn").style.display = "none";
  } else {
    document.getElementById("showMoreBtn").style.display = "block";
  }
}

window.addEventListener("DOMContentLoaded", () => {
  loadDefaultProduct();
});
