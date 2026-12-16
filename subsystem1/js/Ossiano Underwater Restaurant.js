var dishes = [
    {
        name: "Charred Bloom",
        image: "../Ossiano-orders/Ossiano-Charred Bloom.jpg",
        price: 288,
        description: "Smoked cauliflower with saffron emulsion"
    },
    {
        name: "Garden Blush",
        image: "../Ossiano-orders/Ossiano-Garden Blush.jpg",
        price: 268,
        description: "Beetroot tartare with horseradish snow"
    },
    {
        name: "Golden Lace",
        image: "../Ossiano-orders/Ossiano-Golden Lace.jpg",
        price: 328,
        description: "Delicate turbot with champagne beurre blanc"
    },
    {
        name: "Petal Crown",
        image: "../Ossiano-orders/Ossiano-Petal Crown.jpg",
        price: 298,
        description: "Edible flowers with citrus-infused scallop"
    },
    {
        name: "Prism",
        image: "../Ossiano-orders/Ossiano-Prism.jpg",
        price: 308,
        description: "Layered textures of the sea — our chef's signature"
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
        orderBtn.textContent = "Reserve This Course";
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
        restaurant: "Ossiano"
    });
    localStorage.setItem('myOrders', JSON.stringify(myOrders));
    alert("Added " + dishName + " to your tasting menu — $" + dishPrice);
}

window.onload = function() {
    loadDishes();
};
