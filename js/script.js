//------------------ header user info ------------------
let userInfo = document.querySelector("#user-info")
let userData = document.querySelector("#user")
let links = document.querySelector("#links")

if(localStorage.getItem("username")){
    links.remove()
    userInfo.style.display = "flex"
    let nameToShow = localStorage.getItem("firstName") || localStorage.getItem("username");
    userData.innerHTML = `Hello ${nameToShow}`;
}
let logOutBtn = document.querySelector("#logout")
logOutBtn.addEventListener("click", function(){
    localStorage.clear();
    setTimeout(() => {
        window.location = "login.html"
    }, 1500)
})

// Shopping Cart
let allProducts = document.querySelector(".products")
let cartProductsDiv = document.querySelector(".carts-products div")
let badge = document.querySelector(".badge")
let products = [
    {
        id: 1,
        title: "Concealer",
        price: 8,
        category: "face",
        image: "images/concealer.jpg"
    },
    {
        id: 2,
        title: "Eyeliner",
        price: 3,
        category: "eyes",
        image: "images/eyeliner.jpg"
    },
    {
        id: 3,
        title: "Lipglass",
        price: 4,
        category: "lips",
        image: "images/lipglass.jpg"
    },
    {
        id: 4,
        title: "lipstick",
        price: 5,
        category: "lips",
        image: "images/lipstick.jpg"
    },
    {
        id: 5,
        title: "Contouring",
        price: 6,
        category: "face",
        image: "images/contouring.jpg"
    },
    {
        id: 6,
        title: "Eye-shadow",
        price: 9,
        category: "eyes",
        image: "images/eye-shadow.jpg"
    },
    {
        id: 7,
        title: "Highlighter",
        price: 7,
        category: "face",
        image: "images/highlighter.jpg"
    },
    {
        id: 8,
        title: "Foundation",
        price: 11,
        category: "face",
        image: "images/foundation.jpg"
    },
    {
        id: 9,
        title: "Mascara",
        price: 4,
        category: "eyes",
        image: "images/mascara.jpg"
    },
]

let addedItem = localStorage.getItem("ProductsInCart") ? JSON.parse(localStorage.getItem("ProductsInCart")) : [];

if(addedItem.length != 0){
    drawCartItems();
    badge.style.display = "block";
    updateBadge();
}

function addToCart(id){
    if(!localStorage.getItem("username")){
        window.location = "login.html";
        return;
    }
    let choosenItem = products.find((item) => item.id === id);
    let exist = addedItem.find((p) => p.id ===id);
    if(exist){
        addedItem = addedItem.filter(p => p.id !== id);
    }else{
        let copy = {...choosenItem};
        copy.qty = 1;
        addedItem.push(copy);
    }
    localStorage.setItem("ProductsInCart", JSON.stringify(addedItem));
    drawCartItems();
    updateBadge();
    drawItems();
}

function removeFromCart(id){
    addedItem = addedItem.filter((item) => item.id !== id);
    localStorage.setItem("ProductsInCart", JSON.stringify(addedItem));
    drawCartItems();
    updateBadge();
    drawItems();
}

function drawCartItems(){
    if(!cartProductsDiv) return;
    cartProductsDiv.innerHTML = "";
    addedItem.forEach(item => {
        let totalPrice = item.qty * Number(item.price);
        cartProductsDiv.innerHTML += `
        <div class="cart-item">
            <div class="cart-header">
                <div class="item-name">${item.title}</div>
                <span class="item-price">Price: $${totalPrice}</span>
            </div>
            <div class="qty-controls">
                <button onclick="updateQty(${item.id}, -1, event)">-</button>
                <span>${item.qty}</span>
                <button onclick="updateQty(${item.id}, 1, event)">+</button>
            </div>
        </div>
        `;
    });
}

function updateQty(id, change, event){
    event.stopPropagation();
    let product = addedItem.find((item) => item.id === id);
    if(product){
        product.qty += change;
        if(product.qty <= 0){
            addedItem = addedItem.filter((item) => item.id !== id);
        }
    }
    localStorage.setItem("ProductsInCart", JSON.stringify(addedItem));
    drawCartItems();
    updateBadge();
    drawItems();
}

function updateBadge(){
    let totalQty = addedItem.reduce((sum, item) => sum + item.qty, 0);
    badge.innerHTML = totalQty;
}

let shoppingCart = document.querySelector(".shopping-cart")
let cartProducts = document.querySelector(".carts-products")
shoppingCart && shoppingCart.addEventListener("click", openCart)
function openCart(){
    if(!cartProducts) return;
    if(cartProductsDiv.innerHTML != ""){
        if(cartProducts.style.display == "block"){
            cartProducts.style.display = "none"
        }else{
            cartProducts.style.display = "block"
        }
    }
}

// Search Bar
let searchInput = document.querySelector("#searchInput")
let searchType = document.querySelector("#searchType")

searchInput && searchInput.addEventListener("input", function(){
    let query = searchInput.value.toLowerCase();
    let type = searchType.value;
    let filteredProducts = products.filter((item) => {
        return item[type].toLowerCase().startsWith(query);
    });
    drawItems(filteredProducts);
})

function drawItems(items = products){
    let favorites = JSON.parse(localStorage.getItem("FavoriteProducts")) || [];
    let cart = JSON.parse(localStorage.getItem("ProductsInCart")) || [];

    let y = items.map((item) => {
        let isFav = favorites.some(f => f.id === item.id);
        let heartClass = isFav ? "fa-solid fa-heart active" : "fa-regular fa-heart";

        let inCart = cart.some(c => c.id === item.id);
        let cartBtnText = inCart ? "Remove From Cart" : "Add To Cart";
        let cartBtnAction = inCart ? `removeFromCart(${item.id})` : `addToCart(${item.id})`;
        let cartBtnClass = inCart ? "add-to-cart remove" : "add-to-cart";

        return `
        <div class="products-item">
            <img class="products-item-img" src="${item.image}" alt="">
            <div class="item-desc">
                <h2>${item.title}</h2>
                <p>price: $${item.price}</p>
                <p>category: ${item.category}</p>
            </div>
            <div class="item-action">
                <i class="${heartClass}" data-id="${item.id}"></i>
                <button class="${cartBtnClass}" onClick="${cartBtnAction}">${cartBtnText}</button>
            </div>
        </div> 
        `
    }).join("");
    allProducts.innerHTML = y;
    attachHeartEvents();
}

function attachHeartEvents(){
    document.querySelectorAll(".fa-heart").forEach(heart => {
        heart.onclick = null
        heart.addEventListener("click", function(e){
            e.stopPropagation();
            if(!localStorage.getItem("username")){
                window.location = "login.html";
                return;
            }
            let id = parseInt(heart.getAttribute("data-id"));
            let product = products.find(p => p.id === id);
            let favorites = JSON.parse(localStorage.getItem("FavoriteProducts")) || [];
            let index = favorites.findIndex((item) => item.title === product.title);
            if(index === -1){
                favorites.push(product);
                heart.classList.add("fa-solid", "active");
                heart.classList.remove("fa-regular");
            }else{
                favorites.splice(index, 1);
                heart.classList.remove("fa-solid", "active");
                heart.classList.add("fa-regular");
            }
            localStorage.setItem("FavoriteProducts", JSON.stringify(favorites));
            if(typeof drawFavorites === "function"){try{drawFavorites();}catch(e){}}
            drawItems();
        });
    });
}
drawItems();
drawCartItems();
updateBadge();
