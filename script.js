// Product cards loaded from MongoDB
let products = [];

// Search and filter elements
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");

// Cart elements
const cartCount = document.getElementById("cart-count");
const cartItems = document.getElementById("cartItems");
const totalPrice = document.getElementById("totalPrice");

// Store cart products
let cart = [];
let selectedProduct=null;




// 1. PRODUCT SEARCH

searchInput.addEventListener("input", filterProducts);


// 2. CATEGORY FILTER

categoryFilter.addEventListener("change", filterProducts);


function filterProducts() {

    const searchText = searchInput.value.toLowerCase();

    const selectedCategory = categoryFilter.value;

    products.forEach(function(product) {

        const productName =
            product.querySelector("h3").textContent.toLowerCase();

        const productCategory = product.dataset.category;

        const matchesSearch = productName.includes(searchText);

        const matchesCategory =
            selectedCategory === "all" ||
            selectedCategory === productCategory;

        if (matchesSearch && matchesCategory) {
            product.style.display = "";
        } else {
            product.style.display = "none";
        }

    });

}





// 4. UPDATE CART

function updateCart() {

    cartItems.innerHTML = "";

    let total = 0;

    let itemCount = 0;

    if (cart.length === 0) {

        cartItems.innerHTML = "<p>Your cart is empty.</p>";

    }

    cart.forEach(function(item) {

        const itemTotal = item.price * item.quantity;

        total += itemTotal;

        itemCount += item.quantity;

        const cartRow = document.createElement("div");

        cartRow.className = "cart-item";

        cartRow.innerHTML = `
            <div>
                <h3>${item.name}</h3>
                <p>₹${item.price} each</p>
            </div>

            <div class="quantity-controls">

                <button class="minus-btn">−</button>

                <span>${item.quantity}</span>

                <button class="plus-btn">+</button>

            </div>

            <p>₹${itemTotal.toLocaleString("en-IN")}</p>

            <button class="remove-btn">Remove</button>
        `;


        // Decrease quantity

        cartRow.querySelector(".minus-btn").addEventListener(
            "click", function() {

                item.quantity--;

                if (item.quantity <= 0) {

                    cart = cart.filter(p => p.id !== item.id);

                }

                updateCart();

            }
        );


        // Increase quantity

        cartRow.querySelector(".plus-btn").addEventListener(
            "click", function() {

                item.quantity++;

                updateCart();

            }
        );


        // Remove product

        cartRow.querySelector(".remove-btn").addEventListener(
            "click", function() {

                cart = cart.filter(p => p.id !== item.id);

                updateCart();

            }
        );


        cartItems.appendChild(cartRow);

    });


    // Update cart count and total

    cartCount.textContent = itemCount;

    totalPrice.textContent = total.toLocaleString("en-IN");

}




async function fetchProducts() {
    try {
        const response = await fetch(
            "http://localhost:5000/api/products"
        );

        if (!response.ok) {
            throw new Error("Failed to fetch products");
        }

        const products = await response.json();

        console.log("Products from MongoDB:", products);

        displayProducts(products);

    } catch (error) {
        console.error("Error:", error);
    }
}

function displayProducts(productList) {

    const container = document.getElementById("product-container");

    container.innerHTML = "";

    productList.forEach(product => {

        const card = document.createElement("div");

        card.className = "product-card";

        card.dataset.id = product._id;
        card.dataset.category = product.category;
        card.dataset.price = product.price;

        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}">

            <h3>${product.name}</h3>

            <p>Category: ${product.category}</p>

            <p>Price: ₹${product.price}</p>

           <button class="details-btn">View Details</button>

<button class="add-btn">Add to Cart</button>
        `;

        card.querySelector(".add-btn").addEventListener("click", function() {
            selectedProduct=product;
            const id = product._id;
            const name = product.name;
            const price = Number(product.price);

            const existingProduct = cart.find(item => item.id === id);

            if (existingProduct) {
                existingProduct.quantity++;
            } else {
                cart.push({
                    id: id,
                    name: name,
                    price: price,
                    quantity: 1
                });
            }

            updateCart();
        });

        // View Product Details
card.querySelector(".details-btn").addEventListener("click", function() {
    console.log("Complete clicked product:", product);

    const detailsSection = document.getElementById("product-details");

    document.getElementById("detailImage").src = product.image;
    document.getElementById("detailName").textContent = product.name;
    document.getElementById("detailPrice").textContent = product.price;
    console.log("Selected product description:", product.description);
    document.getElementById("detailDescription").textContent =
        product.description || "No description available.";

    detailsSection.style.display = "block";

    document.getElementById("shop").style.display = "none";

    detailsSection.scrollIntoView({ behavior: "smooth" });

});

        container.appendChild(card);
    });

    products = container.querySelectorAll(".product-card");

    filterProducts();
}

fetchProducts();

// Connect Registration Form to Backend

const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        const name = document.getElementById("registerName").value;
        const email = document.getElementById("registerEmail").value;
        const password = document.getElementById("registerPassword").value;

        const message = document.getElementById("registerMessage");

        try {
            const response = await fetch("http://localhost:5000/api/register", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    name,
                    email,
                    password
                })
            });

            const data = await response.json();

            message.textContent = data.message;

            if (response.ok) {
                message.style.color = "green";
                registerForm.reset();
            } else {
                message.style.color = "red";
            }

        } catch (error) {
            message.textContent = "Unable to connect to server";
            message.style.color = "red";
        }
    });
}

// Connect Login Form to Backend
const loginForm = document.getElementById("loginForm");

if (loginForm) {
  loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;
    const message = document.getElementById("loginMessage");

    try {
      const response = await fetch("http://localhost:5000/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();

      message.textContent = data.message;

      if (response.ok) {
    message.style.color = "green";

    localStorage.setItem("shopEaseToken", data.token);
    localStorage.setItem("shopEaseUser", JSON.stringify(data.user));

    loginForm.reset();

    showLoggedInUser();
}else {
        message.style.color = "red";
      }

    } catch (error) {
      message.textContent = "Unable to connect to server";
      message.style.color = "red";
    }
  });
}

// Display initial cart
updateCart();


// Connect Shopping Cart to Order API

const checkoutBtn = document.getElementById("checkoutBtn");
const orderMessage = document.getElementById("orderMessage");

checkoutBtn.addEventListener("click", async function() {

    // Check whether cart is empty
    if (cart.length === 0) {
        orderMessage.textContent = "Your cart is empty!";
        orderMessage.style.color = "red";
        return;
    }

    // Get login token
    const token = localStorage.getItem("shopEaseToken");

    if (!token) {
        orderMessage.textContent = "Please login before checkout!";
        orderMessage.style.color = "red";
        return;
    }

    // Prepare order items
    const orderItems = cart.map(item => ({
        productId: item.id,
        quantity: item.quantity
    }));

    try {

        const response = await fetch("http://localhost:5000/api/orders", {

            method: "POST",

            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },

            body: JSON.stringify({
                items: orderItems
            })

        });

        const data = await response.json();

        if (response.ok) {

            orderMessage.textContent = data.message;
            orderMessage.style.color = "green";

            // Clear cart after successful order
            cart = [];

            updateCart();

        } else {

            orderMessage.textContent = data.message;
            orderMessage.style.color = "red";

        }

    } catch (error) {

        orderMessage.textContent = "Unable to connect to server.";
        orderMessage.style.color = "red";

        console.error("Order Error:", error);

    }

});
// My Orders - Fetch orders from backend
const loadOrdersBtn = document.getElementById("loadOrdersBtn");
const ordersContainer = document.getElementById("ordersContainer");

loadOrdersBtn.addEventListener("click", async function() {

    const token = localStorage.getItem("shopEaseToken");

    if (!token) {
        ordersContainer.innerHTML =
            "<p>Please login to view your orders.</p>";
        return;
    }

    ordersContainer.innerHTML = "<p>Loading your orders...</p>";

    try {
        const response = await fetch(
            "http://localhost:5000/api/my-orders",
            {
                method: "GET",
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            }
        );

        const data = await response.json();

        if (!response.ok) {
            ordersContainer.innerHTML =
                `<p>${data.message}</p>`;
            return;
        }

        if (data.orders.length === 0) {
            ordersContainer.innerHTML =
                "<p>You have not placed any orders yet.</p>";
            return;
        }

        ordersContainer.innerHTML = "";

        data.orders.forEach(order => {

            const orderCard = document.createElement("div");
            orderCard.className = "order-card";

            const orderDate = new Date(order.createdAt)
                .toLocaleDateString();

            orderCard.innerHTML = `
                <h3>Order ID: ${order._id}</h3>
                <p><strong>Order Date:</strong> ${orderDate}</p>
                <p><strong>Total Amount:</strong> ₹${order.totalAmount}</p>
                <p><strong>Status:</strong> ${order.status}</p>
                <h4>Products:</h4>
                <ul>
                    ${order.items.map(item => `
                        <li>
                            ${item.name} -
                            Quantity: ${item.quantity} -
                            ₹${item.price}
                        </li>
                    `).join("")}
                </ul>
            `;

            ordersContainer.appendChild(orderCard);
        });

    } catch (error) {
        console.error("My Orders Error:", error);
        ordersContainer.innerHTML =
            "<p>Unable to fetch orders. Please try again.</p>";
    }
});
// LOGIN AND LOGOUT DISPLAY

function showLoggedInUser() {

    const user = JSON.parse(
        localStorage.getItem("shopEaseUser")
    );

    if (!user) return;

    document.querySelector(".auth-heading").style.display = "none";
    document.querySelector(".auth-container").style.display = "none";

    document.getElementById("userWelcome").style.display = "block";
    document.getElementById("accountNavLink").style.display = "none";
document.getElementById("myAccountNavLink").style.display = "inline";
document.getElementById("navLogoutLink").style.display = "inline";

    document.getElementById("welcomeMessage").textContent =
        `Welcome, ${user.name}!`;

}

// Logout functionality

document.getElementById("logoutBtn").addEventListener("click", function() {

    localStorage.removeItem("shopEaseToken");
    localStorage.removeItem("shopEaseUser");

    document.querySelector(".auth-heading").style.display = "block";
    document.querySelector(".auth-container").style.display = "flex";

    document.getElementById("userWelcome").style.display = "none";
    document.getElementById("accountNavLink").style.display = "inline";
document.getElementById("myAccountNavLink").style.display = "none";
document.getElementById("navLogoutLink").style.display = "none";

    alert("You have logged out successfully!");

});
// Logout from navigation bar
document.getElementById("navLogoutLink").addEventListener("click", function(event) {
    event.preventDefault();
    document.getElementById("logoutBtn").click();
});

// Back to Shop
document.getElementById("backToShopBtn").addEventListener("click", function() {

    document.getElementById("product-details").style.display = "none";

    document.getElementById("shop").style.display = "block";

    document.getElementById("shop").scrollIntoView({
        behavior: "smooth"
    });

});

// Add to Cart from Product Details
document.getElementById("detailAddToCartBtn").addEventListener("click", function() {

    if (!selectedProduct) {
        alert("Please select a product first!");
        return;
    }

    const id = selectedProduct._id;
    const name = selectedProduct.name;
    const price = Number(selectedProduct.price);

    const existingProduct = cart.find(item => item.id === id);

    if (existingProduct) {
        existingProduct.quantity++;
    } else {
        cart.push({
            id: id,
            name: name,
            price: price,
            quantity: 1
        });
    }

    updateCart();

    alert("Product added to cart successfully!");

});

// Restore login display after page refresh

if (localStorage.getItem("shopEaseToken") &&
    localStorage.getItem("shopEaseUser")) {

    showLoggedInUser();

}