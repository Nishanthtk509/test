
const products = [
  {
    name: "Cloud Comfort Sofa",
    category: "Living Room",
    price: 45999,
    image: "photo-1555041469-a586c61ea9bc"
  },
  {
    name: "Nordic Lounge Chair",
    category: "Accent Furniture",
    price: 18999,
    image: "photo-1503602642458-232111445657"
  },
  {
    name: "Oakwood Coffee Table",
    category: "Living Room",
    price: 12999,
    image: "photo-1533090481720-856c6e3c1fdc"
  },
  {
    name: "Minimal Dining Table",
    category: "Dining",
    price: 28999,
    image: "photo-1538688423619-a81d3f23454b"
  },
  {
    name: "Modern Lounge Sofa",
    category: "Living Room",
    price: 52999,
    image: "photo-1550254478-ead40cc54513"
  },
  {
    name: "Classic Wooden Chair",
    category: "Seating",
    price: 8999,
    image: "photo-1598300053653-8f0b4b7f8e0b"
  },
  {
    name: "Elegant Side Table",
    category: "Living Room",
    price: 7499,
    image: "photo-1499933374294-4584851497cc"
  },
  {
    name: "Natural Bed Frame",
    category: "Bedroom",
    price: 35999,
    image: "photo-1505693416388-ac5ce068fe85"
  }
];

let cart = [];

const productGrid = document.getElementById("productGrid");
const cartCount = document.getElementById("cartCount");

// Format Indian currency
function formatPrice(price) {
  return "₹" + price.toLocaleString("en-IN");
}

// Display products

function renderProducts() {
  productGrid.innerHTML = "";

  products.forEach((product, index) => {
    const card = document.createElement("article");

    card.className = "product-card";

    card.innerHTML = `
      <a href="product.html?id=${index}" class="product-link">
        <div class="product-image">
          <img
            src="https://images.unsplash.com/${product.image}?w=650&auto=format&fit=crop"
            alt="${product.name}"
            loading="lazy"
          >
        </div>

        <div class="product-info">
          <p>${product.category}</p>
          <h3>${product.name}</h3>
          <div class="product-price">
            ${formatPrice(product.price)}
          </div>
        </div>
      </a>

      <button class="add-cart" type="button">
        ADD TO BAG +
      </button>
    `;

    card.querySelector(".add-cart").addEventListener("click", () => {
      addToCart(index);
    });

    productGrid.appendChild(card);
  });
}


// Add to cart
function addToCart(index) {
  cart.push(products[index]);

  updateCart();

  alert(products[index].name + " added to your bag!");
}

// Update cart
function updateCart() {
  cartCount.textContent = cart.length;
}

// Show cart
function showCart() {
  if (cart.length === 0) {
    alert("Your shopping bag is empty.");
    return;
  }

  const total = cart.reduce(
    (sum, product) => sum + product.price,
    0
  );

  const items = cart.map(
    product => `${product.name} - ${formatPrice(product.price)}`
  ).join("\n");

  alert(
    "YOUR SHOPPING BAG\n\n" +
    items +
    "\n\nTotal: " + formatPrice(total)
  );
}

// Mobile navigation
const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");

menuBtn.addEventListener("click", () => {
  navMenu.classList.toggle("open");
});

document.querySelectorAll("#navMenu a").forEach(link => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("open");
  });
});

// Newsletter
const newsletterForm = document.getElementById("newsletterForm");

newsletterForm.addEventListener("submit", function(event) {
  event.preventDefault();

  document.getElementById("newsletterMessage").textContent =
    "Thank you for subscribing!";

  newsletterForm.reset();
});

// Initialize
renderProducts();
