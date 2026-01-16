// NAVIGASI AND HEADER
const hamburger = document.querySelector(".bar-wrapper");
const nav = document.querySelector(".nav-menu");

function toggleNav() {
  const isActive = nav.classList.toggle("active");
  hamburger.innerHTML = isActive
    ? '<i class="fa-solid fa-x"></i>'
    : '<i class="fa-solid fa-bars"></i>';
}

hamburger.addEventListener("click", (e) => {
  e.stopPropagation();
  toggleNav();
});

document.addEventListener("click", (e) => {
  if (!hamburger.contains(e.target)) {
    nav.classList.remove("active");
    hamburger.innerHTML = '<i class="fa-solid fa-bars"></i>';
  }
});

// HANDLE CLICK PRODUCT
document.addEventListener("click", (e) => {
  const card = e.target.closest(".product-card");
  if (!card) return;

  const title = card.querySelector(".product-title").textContent;
  const desc = card.querySelector(".product-desc").textContent;
  const img = card.querySelector("img").src;
  const rating = card.querySelector(".product-rating span").textContent;
  const price = card
    .querySelector(".product-price")
    .textContent.replace("$", "");

  openProductModal({ img, title, desc, rating, price });
});

const modal = document.getElementById("productModal");
const modalImage = document.getElementById("modalImage");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");
const modalRating = document.getElementById("modalRating");
const modalPrice = document.getElementById("modalPrice");
const closeModal = document.querySelector(".close-modal");

function openProductModal(product) {
  modalImage.src = product.img;
  modalTitle.textContent = product.title;
  modalDesc.textContent = product.desc;
  modalRating.textContent = product.rating;
  modalPrice.textContent = product.price;

  modal.classList.remove("hidden");
}

closeModal.addEventListener("click", () => {
  modal.classList.add("hidden");
});

modal.addEventListener("click", (e) => {
  // Klik luar modal menutup modal
  if (e.target === modal) {
    modal.classList.add("hidden");
  }
});
