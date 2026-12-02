
const products = [
  {
    name: "Cloud Comfort Sofa",
    category: "Living Room",
    price: 45999,
    image: "photo-1555041469-a586c61ea9bc",
    description: "Experience ultimate comfort with our Cloud Comfort Sofa. Designed with premium upholstery and soft cushions.",
    rating: "4.9",
    reviews: 128,
    oldPrice: 54999
  },
  {
    name: "Nordic Lounge Chair",
    category: "Accent Furniture",
    price: 18999,
    image: "photo-1503602642458-232111445657",
    description: "A beautifully crafted lounge chair that brings elegance and comfort to your living space.",
    rating: "4.8",
    reviews: 96,
    oldPrice: 22999
  },
  {
    name: "Oakwood Coffee Table",
    category: "Living Room",
    price: 12999,
    image: "photo-1533090481720-856c6e3c1fdc",
    description: "A timeless wooden coffee table with a minimalist design and natural finish.",
    rating: "4.7",
    reviews: 82,
    oldPrice: 15999
  },
  {
    name: "Minimal Dining Table",
    category: "Dining",
    price: 28999,
    image: "photo-1538688423619-a81d3f23454b",
    description: "Bring people together around this elegant and functional dining table.",
    rating: "4.9",
    reviews: 105,
    oldPrice: 34999
  }
];

// GET SELECTED PRODUCT

const params = new URLSearchParams(window.location.search);
const productId = Number(params.get("id"));

const product = products[productId];

if (!product) {
  document.querySelector("main").innerHTML =
    '<div class="container section"><h2>Product not found</h2><a href="index.html">Back to shop</a></div>';
} else {
  document.title = product.name + " | HAVEN";

  document.querySelector(".product-title").textContent = product.name;

  document.querySelector(".product-price").innerHTML = `
    ₹${product.price.toLocaleString("en-IN")}
    <del>₹${product.oldPrice.toLocaleString("en-IN")}</del>
    <span class="discount">
      ${Math.round((1 - product.price / product.oldPrice) * 100)}% OFF
    </span>
  `;

  document.querySelector(".product-details .description").textContent =
    product.description;

  document.querySelector(".product-details .eyebrow").textContent =
    "HAVEN COLLECTION / " + product.category.toUpperCase();

  document.querySelector(".rating").innerHTML = `
    <span>★★★★★</span>
    <a href="#reviews">(${product.reviews} customer reviews)</a>
  `;

  document.getElementById("mainImage").src =
    `https://images.unsplash.com/${product.image}?w=1000`;
}

// IMAGE GALLERY

function changeImage(element) {
  const mainImage = document.getElementById("mainImage");

  mainImage.src = element.src.replace("w=500", "w=1000");

  document.querySelectorAll(".thumbnail").forEach(img => {
    img.classList.remove("active");
  });

  element.classList.add("active");
}


// COLOR SELECTION

let selectedColor = "Cream";

document.querySelectorAll(".color-option").forEach(button => {
  button.addEventListener("click", () => {

    document.querySelectorAll(".color-option").forEach(item => {
      item.classList.remove("selected");
    });

    button.classList.add("selected");

    selectedColor = button.dataset.color;

    document.getElementById("selectedColor").textContent =
      selectedColor;
  });
});


// QUANTITY

let quantity = 1;

const quantityDisplay = document.getElementById("quantity");

document.getElementById("plusBtn").addEventListener("click", () => {
  quantity++;
  quantityDisplay.textContent = quantity;
});

document.getElementById("minusBtn").addEventListener("click", () => {
  if (quantity > 1) {
    quantity--;
    quantityDisplay.textContent = quantity;
  }
});


// ADD TO CART

document.getElementById("addCartBtn").addEventListener("click", () => {

  const cartItems = JSON.parse(
    localStorage.getItem("havenCart") || "[]"
  );

  const existing = cartItems.find(item =>
    item.name === "Cloud Comfort Sofa" &&
    item.color === selectedColor
  );

  if (existing) {
    existing.quantity += quantity;
  } else {
    cartItems.push({
      name: "Cloud Comfort Sofa",
      price: 45999,
      color: selectedColor,
      quantity: quantity
    });
  }

  localStorage.setItem("havenCart", JSON.stringify(cartItems));

  updateProductCartCount();

  alert("Product added to your cart!");
});


// CART COUNT

function updateProductCartCount() {
  const cartItems = JSON.parse(
    localStorage.getItem("havenCart") || "[]"
  );

  const count = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  document.getElementById("cartCount").textContent = count;
}


// SHOW CART

function showCart() {
  const cartItems = JSON.parse(
    localStorage.getItem("havenCart") || "[]"
  );

  if (!cartItems.length) {
    alert("Your cart is empty!");
    return;
  }

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const details = cartItems.map(item =>
    `${item.name} (${item.color}) x ${item.quantity}`
  ).join("\n");

  alert(
    "YOUR CART\n\n" +
    details +
    "\n\nTotal: ₹" + total.toLocaleString("en-IN")
  );
}


// BUY NOW

document.getElementById("buyNowBtn").addEventListener("click", () => {

  const cartItems = JSON.parse(
    localStorage.getItem("havenCart") || "[]"
  );

  const existing = cartItems.find(item =>
    item.name === "Cloud Comfort Sofa" &&
    item.color === selectedColor
  );

  if (existing) {
    existing.quantity += quantity;
  } else {
    cartItems.push({
      name: "Cloud Comfort Sofa",
      price: 45999,
      color: selectedColor,
      quantity: quantity
    });
  }

  localStorage.setItem("havenCart", JSON.stringify(cartItems));

  updateProductCartCount();

  alert("Your item is ready for checkout! Connect a checkout page to complete your purchase.");
});


// RELATED PRODUCTS

const related = [
  {
    name: "Nordic Lounge Chair",
    price: 18999,
    image: "photo-1503602642458-232111445657"
  },
  {
    name: "Oakwood Coffee Table",
    price: 12999,
    image: "photo-1533090481720-856c6e3c1fdc"
  },
  {
    name: "Modern Lounge Sofa",
    price: 52999,
    image: "photo-1550254478-ead40cc54513"
  },
  {
    name: "Natural Bed Frame",
    price: 35999,
    image: "photo-1505693416388-ac5ce068fe85"
  }
];

const relatedContainer = document.getElementById("relatedProducts");

related.forEach(product => {

  const card = document.createElement("div");

  card.className = "product-card";

  card.innerHTML = `
    <div class="product-image">
      <img
        src="https://images.unsplash.com/${product.image}?w=600"
        alt="${product.name}"
        loading="lazy"
      >
    </div>

    <div class="product-info">
      <h3>${product.name}</h3>
      <div class="product-price">
        ₹${product.price.toLocaleString("en-IN")}
      </div>
    </div>
  `;

  relatedContainer.appendChild(card);
});


// INITIALIZE

updateProductCartCount();
