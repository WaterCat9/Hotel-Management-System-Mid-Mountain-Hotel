var dishes = [
    {
        name: "American Burger",
        image: "../Forest Restaurant-orders/American burger.jpg",
        price: 88,
        description: "Dry-aged Wagyu patty with black truffle aioli"
    },
    {
        name: "Britspud",
        image: "../Forest Restaurant-orders/Britspud.jpg",
        price: 168,
        description: "Heritage potatoes with crème fraîche and caviar"
    },
    {
        name: "Dolcie",
        image: "../Forest Restaurant-orders/Dolcie.jpg",
        price: 288,
        description: "Decadent chocolate fondant with gold leaf"
    },
    {
        name: "Foie Gras",
        image: "../Forest Restaurant-orders/Foie Gras.jpg",
        price: 288,
        description: "Pan-seared with brioche and fig compote"
    },
    {
        name: "Lemon Shrimp",
        image: "../Forest Restaurant-orders/lemon shrimp.jpg",
        price: 48,
        description: "Wild-caught prawns with preserved lemon butter"
    },
    {
        name: "Garden Salad",
        image: "../Forest Restaurant-orders/salad.jpg",
        price: 38,
        description: "Heirloom vegetables from our estate gardens"
    }
];

function loadDishes() {
    var grid = document.getElementById("dishesGrid");
    if (!grid) return;

    for (var i = 0; i < dishes.length; i++) {
        var dish = dishes[i];

        var card = document.createElement("div");
        card.className = "dish-card";

        var img = document.createElement("img");
        img.src = dish.image;
        img.alt = dish.name;
        img.className = "dish-image";

        var info = document.createElement("div");
        info.className = "dish-info";

        var nameDiv = document.createElement("div");
        nameDiv.className = "dish-name";
        nameDiv.textContent = dish.name;

        var descDiv = document.createElement("div");
        descDiv.className = "dish-description";
        descDiv.textContent = dish.description;

        var priceDiv = document.createElement("div");
        priceDiv.className = "dish-price";
        priceDiv.textContent = "$" + dish.price;

        var orderBtn = document.createElement("button");
        orderBtn.className = "order-btn";
        orderBtn.textContent = "Order Now";
        orderBtn.onclick = (function(dishName, dishPrice) {
            return function() { addOrder(dishName, dishPrice); };
        })(dish.name, dish.price);

        info.appendChild(nameDiv);
        info.appendChild(descDiv);
        info.appendChild(priceDiv);
        info.appendChild(orderBtn);
        card.appendChild(img);
        card.appendChild(info);
        grid.appendChild(card);
    }
}

function addOrder(dishName, dishPrice) {
    var myOrders = JSON.parse(localStorage.getItem('myOrders') || '[]');
    myOrders.push({
        name: dishName,
        price: dishPrice,
        time: new Date().toLocaleString(),
        restaurant: "The Forest"
    });
    localStorage.setItem('myOrders', JSON.stringify(myOrders));
    alert("Added " + dishName + " to your order — $" + dishPrice);
}

window.onload = function() {
    loadDishes();
};
