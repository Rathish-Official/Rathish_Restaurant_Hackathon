const menuItems = [
  {
    id: 1,
    name: "Veg Biryani",
    category: "Biryani",
    price: 250,
    description: "Aromatic basmati rice cooked with vegetables and spices.",
    isVeg: true,
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400",
  },
  {
    id: 2,
    name: "Chicken Biryani",
    category: "Biryani",
    price: 320,
    description:
      "Classic Hyderabadi style chicken biryani layered with long-grain rice.",
    isVeg: false,
    image: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=400",
  },
  {
    id: 3,
    name: "Paneer Tikka",
    category: "Starters",
    price: 220,
    description: "Marinated cottage cheese cubes grilled over charcoal setup.",
    isVeg: true,
    image: "https://vegbuffet.com/wp-content/uploads/2024/07/tawa-paneer-tikka-recipe.jpg",
  },
  {
    id: 4,
    name: "Chicken 65",
    category: "Starters",
    price: 260,
    description: "Spicy, deep-fried chicken bites tossed with curry leaves.",
    isVeg: false,
    image: "https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?w=400",
  },
  {
    id: 5,
    name: "Dal Makhani",
    category: "Main Course",
    price: 240,
    description: "Creamy, slow-cooked black lentils flavored with rich butter.",
    isVeg: true,
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400",
  },
  {
    id: 6,
    name: "Butter Chicken",
    category: "Main Course",
    price: 340,
    description:
      "Tender tandoori chicken simmered in a smooth tomato butter gravy.",
    isVeg: false,
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400",
  },
  {
    id: 7,
    name: "Gulab Jamun",
    category: "Desserts",
    price: 90,
    description:
      "Soft, golden milk-solid dumplings soaked in flavored sugar syrup.",
    isVeg: true,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSWU1iimD7ByKMXeyUWYVzhTXyK0dfA0OaKZlLUhWeHiU1G4MjX2ULm4ZCRrtWYJEiSPD-_Bk5Y_8VXVGl-Rz4yn0y9NqRQcaHPUZhInQ&s=10",
  },
  {
    id: 8,
    name: "Chocolate Brownie",
    category: "Desserts",
    price: 150,
    description: "Fudgy chocolate brownie served warm with molten texture.",
    isVeg: true,
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400",
  },
  {
    id: 9,
    name: "Masala Chai",
    category: "Beverages",
    price: 40,
    description:
      "Brewed black tea infused with fragrant Indian spices and milk.",
    isVeg: true,
    image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=400",
  },
  {
    id: 10,
    name: "Mango Lassi",
    category: "Beverages",
    price: 80,
    description:
      "Refreshing, sweet yogurt drink blended with fresh mango pulp.",
    isVeg: true,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSoQ3GqP-6-EDE-tGrYicmDr-zy0U6ynYdmvQ&s",
  },
  {
    id: 11,
    name: "Mutton Seekh Kebab",
    category: "Starters",
    price: 380,
    description: "Minced spiced mutton skewers grilled to juicy perfection.",
    isVeg: false,
    image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=400",
  },
  {
    id: 12,
    name: "Kadhai Paneer",
    category: "Main Course",
    price: 270,
    description:
      "Cottage cheese cooked with bell peppers in freshly pounded spices.",
    isVeg: true,
    image: "https://www.whiskaffair.com/wp-content/uploads/2020/08/Kadai-Paneer-2-3.jpg",
  },
];

const cart = {};
const menuContainer = document.getElementById("menu-container");

function renderMenuItems(filterCategory) {
  menuContainer.innerHTML = "";

  const filteredItems =
    filterCategory === "All"
      ? menuItems
      : menuItems.filter((item) => item.category === filterCategory);

  filteredItems.forEach((item) => {
    const card = document.createElement("div");
    card.className = "menu-card";

    // Setup veg or non-veg badge template string conditionally
    const indicatorColor = item.isVeg ? "veg" : "non-veg";

    card.innerHTML = `
            <img src="${item.image}" alt="${item.name}">
            <div class="card-details">
                <div class="card-title-row">
                    <h3>${item.name}</h3>
                    <span class="indicator-dot ${indicatorColor}"></span>
                </div>
                <p class="item-price">₹${item.price}</p>
                <p class="item-desc">${item.description}</p>
                <button class="add-to-cart-btn" id="btn-${item.id}" onclick="addToCart(${item.id})">Add to Cart</button>
            </div>
        `;
    menuContainer.appendChild(card);
  });
}

function addToCart(itemId) {
  const item = menuItems.find((i) => i.id === itemId);
  if (cart[itemId]) {
    cart[itemId].quantity += 1;
  } else {
    cart[itemId] = { ...item, quantity: 1 };
  }
  updateCartSummary();

  // Visual interaction confirmation for button click
  const targetButton = document.getElementById(`btn-${itemId}`);
  if (targetButton) {
    targetButton.innerText = "Added!";
    targetButton.style.backgroundColor = "#4CAF50"; // Green for added state
    setTimeout(() => {
      targetButton.innerText = "Add to Cart";
      targetButton.style.backgroundColor = "#ff5722"; // Reset back to default
    }, 1000);
  }
}

function updateCartSummary() {
  const cartSummary = document.getElementById("cart-summary");
  const totalItems = Object.values(cart).reduce(
    (sum, item) => sum + item.quantity,
    0,
  );
  const totalAmount = Object.values(cart).reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  cartSummary.innerText = `Cart: ${totalItems} items | Total: ₹${totalAmount}`;
}

// Category filter click event mapping with active highlight tracking
document.querySelectorAll(".filter-btn").forEach((button) => {
  button.addEventListener("click", (e) => {
    document
      .querySelectorAll(".filter-btn")
      .forEach((btn) => btn.classList.remove("active"));
    e.target.classList.add("active");

    const targetFilter = e.target.getAttribute("data-filter");
    renderMenuItems(targetFilter);
  });
});

// Initial load
renderMenuItems("All");



