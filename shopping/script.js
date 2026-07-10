let products = [
    { name: "iPhone 15", price: 80000, img: "https://images.unsplash.com/photo-1695048133142-1a5d8d8c5f3b" },
    { name: "Samsung S24", price: 70000, img: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf" },
    { name: "OnePlus 12", price: 60000, img: "https://images.unsplash.com/photo-1598327105666-5b89351aff97" },
    { name: "Google Pixel", price: 65000, img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9" },

    { name: "MacBook Pro", price: 120000, img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8" },
    { name: "Dell Laptop", price: 65000, img: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7" },
    { name: "HP Laptop", price: 55000, img: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853" },
    { name: "Lenovo Laptop", price: 50000, img: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef" },

    { name: "iPad Pro", price: 90000, img: "https://images.unsplash.com/photo-1587033411391-5d9e51cce126" },
    { name: "Samsung Tablet", price: 40000, img: "https://images.unsplash.com/photo-1561154464-82e9adf32764" },

    { name: "AirPods", price: 20000, img: "https://images.unsplash.com/photo-1585386959984-a41552231693" },
    { name: "Sony Headphones", price: 18000, img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e" },
    { name: "Boat Headphones", price: 3000, img: "https://images.unsplash.com/photo-1518441902117-f0a8c5f3c2f6" },

    { name: "Smart Watch", price: 5000, img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30" },
    { name: "Apple Watch", price: 35000, img: "https://images.unsplash.com/photo-1551816230-ef5deaed4a26" },

    { name: "Mouse", price: 800, img: "https://images.unsplash.com/photo-1527814050087-3793815479db" },
    { name: "Keyboard", price: 2000, img: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae" },

    { name: "Camera", price: 60000, img: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32" },
    { name: "Nikon Camera", price: 55000, img: "https://images.unsplash.com/photo-1519183071298-a2962be96f83" },

    { name: "Speaker", price: 4000, img: "https://images.unsplash.com/photo-1589003077984-894e133dabab" },

    { name: "Nike Shoes", price: 8000, img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff" },
    { name: "Adidas Shoes", price: 7500, img: "https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb" },

    { name: "T-Shirt", price: 800, img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab" },
    { name: "Jeans", price: 1500, img: "https://images.unsplash.com/photo-1542272604-787c3835535d" },

    { name: "Backpack", price: 2000, img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62" },
    { name: "Sunglasses", price: 1200, img: "https://images.unsplash.com/photo-1511499767150-a48a237f0083" },

    { name: "Perfume", price: 2500, img: "https://images.unsplash.com/photo-1541643600914-78b084683601" },
    { name: "Wallet", price: 1000, img: "https://images.unsplash.com/photo-1627123424574-724758594e93" },

    { name: "Gaming Chair", price: 15000, img: "https://images.unsplash.com/photo-1596079890744-c1a0462d097c" },
    { name: "Desk Lamp", price: 1200, img: "https://images.unsplash.com/photo-1519710164239-da123dc03ef4" }
];

let cart = [];
let total = 0;

// PRODUCTS
function displayProducts(list = products) {
    let box = document.getElementById("product-list");
    box.innerHTML = "";

    list.forEach((p, i) => {
        box.innerHTML += `
        <div class="card">
            <img src="${p.img}">
            <h3>${p.name}</h3>
            <p>₹${p.price}</p>
            <button onclick="addToCart(${i})">Add to Cart</button>
        </div>
        `;
    });
}

displayProducts();

// CART
function addToCart(i) {
    cart.push(products[i]);
    total += products[i].price;
    updateCart();
}

function updateCart() {
    document.getElementById("cart-count").innerText = cart.length;
    document.getElementById("total").innerText = total;

    let box = document.getElementById("cart-items");
    box.innerHTML = "";

    cart.forEach(item => {
        box.innerHTML += `<p>${item.name} - ₹${item.price}</p>`;
    });
}

// SEARCH
function searchProduct() {
    let val = document.getElementById("search").value.toLowerCase();

    let filtered = products.filter(p =>
        p.name.toLowerCase().includes(val)
    );

    displayProducts(filtered);
}

// SLIDER
let images = [
    "https://images.unsplash.com/photo-1607082349566-187342175e2f",
    "https://images.unsplash.com/photo-1517336714731-489689fd1ca8",
    "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9"
];

let i = 0;

setInterval(() => {
    i = (i + 1) % images.length;
    document.getElementById("slide-img").src = images[i];
}, 3000);

// CHECKOUT
function openCheckout() {
    if(cart.length === 0){
        alert("Cart is empty!");
        return;
    }
    document.getElementById("checkout").style.display = "block";
    document.getElementById("final-total").innerText = total;
}

function closeCheckout(){
    document.getElementById("checkout").style.display = "none";
}

function pay(type){
    alert("Payment Successful via " + type);
    cart = [];
    total = 0;
    updateCart();
    closeCheckout();
}

function clearCart(){
    cart = [];
    total = 0;
    updateCart();
}