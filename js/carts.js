let ProductsInCart = localStorage.getItem("ProductsInCart");
let allProducts = document.getElementById("cartContainer");
let totalPriceDiv = document.getElementById("totalPrice");

if(ProductsInCart){
    let items = JSON.parse(ProductsInCart);
    drawCartproducts(items);
}

function drawCartproducts(products){
    if(! products || products.length === 0){
        allProducts.innerHTML = "<p style='text-align:center; color:gray; width:100%'>No items in the cart yet</p>";
        totalPriceDiv.innerHTML = "";
        return;
    }
    let y = products.map((item) => {
        return `
        <div class="products-item">
            <img class="products-item-img" src="${item.image}" alt="">
            <div class="item-desc">
                <h2>${item.title}</h2>
                <p>category: ${item.category}</p>
                <div class="qty-controls">
                    <button onclick="updateQty(${item.id}, -1)">-</button>
                    <span>${item.qty}</span>
                    <button onclick="updateQty(${item.id}, 1)">+</button>
                </div>
            </div>
            <div class="remove-container">
                <button class="remove-btn" onClick="removeFromCart(${item.id})">Remove From Cart</button>
            </div>
        </div> 
        `
    }).join("");
    allProducts.innerHTML = y;

    let total = products.reduce((sum, item) => sum + (item.price * item.qty), 0);
    totalPriceDiv.innerHTML = `<h3>Total Price: $${total}</h3>`;
}

function updateQty(id, change){
    let cart = JSON.parse(localStorage.getItem("ProductsInCart")) || [];
    let product = cart.find((item) => item.id === id);
    if(product){
        product.qty += change;
        if(product.qty <= 0){
            cart = cart.filter((item) => item.id !== id);
        }
    }
    localStorage.setItem("ProductsInCart", JSON.stringify(cart));
    drawCartproducts(cart);
    updateBadge();
}

function removeFromCart(id){
    let cart = JSON.parse(localStorage.getItem("ProductsInCart")) || [];
    cart = cart.filter((item) => item.id !== id);
    localStorage.setItem("ProductsInCart", JSON.stringify(cart));
    drawCartproducts(cart);
    updateBadge();
}

function updateBadge(){
    let cart = JSON.parse(localStorage.getItem("ProductsInCart")) || [];
    let totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
    let badge = document.querySelector(".badge");
    if(badge){
        if(totalQty > 0){
            badge.style.display = "block";
            badge.innerHTML = totalQty;
        }else{
            badge.style.display = "none";
        }
    }
}
updateBadge();

// //////////////////////////////////////////////////

let favoritesDiv = document.getElementById("favoritesContainer");
function drawFavorites(){
    let favorites = JSON.parse(localStorage.getItem("FavoriteProducts")) || [];
    if(!favoritesDiv) return;
    if(favorites.length === 0){
        favoritesDiv.innerHTML = "<p style='text-align:center; color:gray; width:100%'>No favorite items yet ♥</p>";
        return;
    }
    let favHtml = favorites.map((item) => {
        return `
        <div class="favorites-item">
            <img src="${item.image}" alt="">
            <h3>${item.title}</h3>
            <p>Category: ${item.category}</p>
            <i class="fa-solid fa-heart fav-heart active" data-id="${item.id}" onclick="toggleFavorite(${item.id})"></i>
        </div>
        `;
    }).join("");
    favoritesDiv.innerHTML = favHtml;
}

function toggleFavorite(id){
    let favorites = JSON.parse(localStorage.getItem("FavoriteProducts")) || [];
    let index = favorites.findIndex((item) => item.id === id);
    if(index !== -1){
        favorites.splice(index, 1);
    }
    localStorage.setItem("FavoriteProducts", JSON.stringify(favorites));
    drawFavorites();
    try{drawItems();}catch(e){}
}
drawFavorites();

