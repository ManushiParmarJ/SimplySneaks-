// Auth Modal
const authModal = document.getElementById("authModal")
const userAuthBtn = document.getElementById("userAuthBtn")
const closeAuthModal = document.getElementById("closeAuthModal")
const loginTab = document.getElementById("loginTab")
const signupTab = document.getElementById("signupTab")
const loginForm = document.getElementById("loginForm")
const signupForm = document.getElementById("signupForm")

// Auth Modal Functions
function openAuthModal() {
  authModal.classList.remove("hidden")
  authModal.classList.add("flex")
  document.body.classList.add("modal-open")
}

function closeAuthModal() {
  authModal.classList.add("hidden")
  authModal.classList.remove("flex")
  document.body.classList.remove("modal-open")
}

function switchToLogin() {
  loginTab.classList.add("text-gray-900", "border-b-2", "border-black")
  loginTab.classList.remove("text-gray-500")
  signupTab.classList.add("text-gray-500")
  signupTab.classList.remove("text-gray-900", "border-b-2", "border-black")
  loginForm.classList.remove("hidden")
  signupForm.classList.add("hidden")
}

function switchToSignup() {
  signupTab.classList.add("text-gray-900", "border-b-2", "border-black")
  signupTab.classList.remove("text-gray-500")
  loginTab.classList.add("text-gray-500")
  loginTab.classList.remove("text-gray-900", "border-b-2", "border-black")
  signupForm.classList.remove("hidden")
  loginForm.classList.add("hidden")
}

// Event Listeners for Auth
userAuthBtn.addEventListener("click", openAuthModal)
closeAuthModal.addEventListener("click", closeAuthModal)
loginTab.addEventListener("click", switchToLogin)
signupTab.addEventListener("click", switchToSignup)

// Hero Carousel
const heroCarousel = document.getElementById("heroCarousel")
const prevHeroSlide = document.getElementById("prevHeroSlide")
const nextHeroSlide = document.getElementById("nextHeroSlide")
let currentHeroSlide = 0
const heroSlides = [
  {
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-02-10%20165509-pWPettlDFobjUNMOufUcg8m7gOkiNX.png",
    alt: "Converse x Patta Collection",
  },
  // Add more slides
]

function updateHeroCarousel() {
  heroCarousel.style.transform = `translateX(-${currentHeroSlide * 100}%)`
}

prevHeroSlide.addEventListener("click", () => {
  currentHeroSlide = (currentHeroSlide - 1 + heroSlides.length) % heroSlides.length
  updateHeroCarousel()
})

nextHeroSlide.addEventListener("click", () => {
  currentHeroSlide = (currentHeroSlide + 1) % heroSlides.length
  updateHeroCarousel()
})

// Products Grid
const productGrid = document.getElementById("productGrid")
const products = [
  {
    id: "1",
    brand: "Jordan",
    name: "AIR JORDAN 3",
    color: "CEMENT GREY",
    price: 19295,
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-02-10%20165559-aDd0IeZZIrOJG4KrCKeCYhpPnvXUnd.png",
    trending: true,
  },
  // Add more products
]

function renderProducts() {
  productGrid.innerHTML = products
    .map(
      (product) => `
        <a href="/products/${product.id}" class="group product-card">
            <div class="relative aspect-square mb-4">
                <img src="${product.image}" alt="${product.name}" class="w-full h-full object-cover rounded-lg">
                ${
                  product.trending
                    ? `
                    <span class="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 text-xs rounded">
                        TRENDING
                    </span>
                `
                    : ""
                }
            </div>
            <div class="flex items-center justify-between mb-2">
                <h3 class="text-sm font-medium">${product.brand}</h3>
                <button class="add-to-cart">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
                    </svg>
                </button>
            </div>
            <h4 class="text-sm text-gray-600 mb-1">${product.name}</h4>
            <p class="text-sm text-gray-500 mb-2">${product.color}</p>
            <p class="text-sm font-medium">₹${product.price.toLocaleString()}</p>
        </a>
    `,
    )
    .join("")
}

// Stores Carousel
const storesCarousel = document.getElementById("storesCarousel")
const prevStoreSlide = document.getElementById("prevStoreSlide")
const nextStoreSlide = document.getElementById("nextStoreSlide")
let currentStoreSlide = 0
const stores = [
  {
    id: 1,
    city: "DELHI",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-02-10%20165611-uRgmLqGbPwVMwy09uHyCe8B69Bq9Fq.png",
  },
  {
    id: 2,
    city: "HYDERABAD",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-02-10%20165611-uRgmLqGbPwVMwy09uHyCe8B69Bq9Fq.png",
  },
  {
    id: 3,
    city: "MUMBAI",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-02-10%20165611-uRgmLqGbPwVMwy09uHyCe8B69Bq9Fq.png",
  },
  {
    id: 4,
    city: "BANGALORE",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-02-10%20165611-uRgmLqGbPwVMwy09uHyCe8B69Bq9Fq.png",
  },
]

function renderStores() {
  storesCarousel.innerHTML = stores
    .map(
      (store) => `
        <div class="w-full flex-shrink-0 px-2">
            <div class="relative aspect-[4/3]">
                <img src="${store.image}" alt="${store.city} Store" class="w-full h-full object-cover rounded-lg">
                <div class="absolute inset-0 bg-black/40 flex items-center justify-center">
                    <h3 class="text-white text-3xl font-bold">${store.city}</h3>
                </div>
            </div>
        </div>
    `,
    )
    .join("")
}

function updateStoresCarousel() {
  storesCarousel.style.transform = `translateX(-${currentStoreSlide * 100}%)`
}

prevStoreSlide.addEventListener("click", () => {
  currentStoreSlide = (currentStoreSlide - 1 + stores.length) % stores.length
  updateStoresCarousel()
})

nextStoreSlide.addEventListener("click", () => {
  currentStoreSlide = (currentStoreSlide + 1) % stores.length
  updateStoresCarousel()
})

// Initialize everything
document.addEventListener("DOMContentLoaded", () => {
  renderProducts()
  renderStores()
})

