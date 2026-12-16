var storedData = localStorage.getItem('myOrders');
var myOrders;
if (storedData) {
    myOrders = JSON.parse(storedData);
} else {
    myOrders = [];
}
function addOrder(dishName, dishPrice) {
    var newOrder = {
        name: dishName,
        price: dishPrice,
        time: new Date().toLocaleString()
    };
    myOrders.push(newOrder);
    localStorage.setItem('myOrders', JSON.stringify(myOrders));
    alert("Successfully added " + dishName + "!");
}

var currentSlide = 0;
var totalSlides = 4;

function moveCarousel(direction) {
    var track = document.getElementById('imagetrack');
    var dots = document.querySelectorAll('.dot');
    var infos = document.querySelectorAll('.restaurant-info');

    currentSlide = currentSlide + direction;

    if (currentSlide < 0) {
        currentSlide = totalSlides - 1;
    } else if (currentSlide >= totalSlides) {
        currentSlide = 0;
    }

    track.style.transform = 'translateX(-' + (currentSlide * 100) + '%)';

    for (var i = 0; i < dots.length; i++) {
        if (i == currentSlide) {
            dots[i].classList.add('active');
        } else {
            dots[i].classList.remove('active');
        }
    }

    for (var i = 0; i < infos.length; i++) {
        if (i == currentSlide) {
            infos[i].classList.add('show');
        } else {
            infos[i].classList.remove('show');
        }
    }
}

function goToSlide(index) {
    var track = document.getElementById('imagetrack');
    var dots = document.querySelectorAll('.dot');
    var infos = document.querySelectorAll('.restaurant-info');

    currentSlide = index;
    track.style.transform = 'translateX(-' + (currentSlide * 100) + '%)';

    for (var i = 0; i < dots.length; i++) {
        if (i == currentSlide) {
            dots[i].classList.add('active');
        } else {
            dots[i].classList.remove('active');
        }
    }

    for (var i = 0; i < infos.length; i++) {
        if (i == currentSlide) {
            infos[i].classList.add('show');
        } else {
            infos[i].classList.remove('show');
        }
    }
}

window.onload = function() {
    setTimeout(function() {
        var firstInfo = document.querySelector('.restaurant-info');
        if (firstInfo) {
            firstInfo.classList.add('show');
        }
    }, 100);

    var menu = document.getElementById("menulist");
    if (!menu) return;

    var dishes = [
        { name: "Braised Pork", price: "88", img: "../image/Braised Pork.jpg" },
        { name: "Steak", price: "288", img: "../image/Steak.jpg" },
        { name: "Foie Gras", price: "188", img: "../image/Foie Gras.jpg" },
        { name: "Wheel Pasta", price: "88", img: "../image/Wheel Pasta.jpg" },
        { name: "Sashimi", price: "799", img: "../image/Sashimi.jpg" },
        { name: "Black Forest Cake", price: "28", img: "../image/Black Forest Cake.jpg" },
        { name: "Ice Cream", price: "19.99", img: "../image/Ice Cream.jpg" },
        { name: "Spicy Clams", price: "188.99", img: "../image/Spicy Clams.jpg" },
        { name: "Fruit Tea", price: "18.99", img: "../image/Fruit Tea.jpg" },
        { name: "Lafite Wine", price: "1899", img: "../image/Lafite Wine.jpg" },
        { name: "Moutai", price: "800", img: "../image/Moutai.jpg" },
        { name: "chicken wing", price: "80", img: "../image/chicken wing.jpg" }
    ];

    for (var i = 0; i < dishes.length; i++) {
        var dishCard = document.createElement("div");
        dishCard.className = "dish-card";

        var imgTag = document.createElement("img");
        imgTag.src = dishes[i].img;
        imgTag.width = 100;

        var h3Tag = document.createElement("h3");
        h3Tag.innerHTML = dishes[i].name;

        var pTag = document.createElement("p");
        pTag.innerHTML = "$" + dishes[i].price;

        var btnTag = document.createElement("button");
        btnTag.className = "btn btn-success";
        btnTag.innerHTML = "Order This Dish";
        btnTag.onclick = (function(name, price) {
            return function() { addOrder(name, price); };
        })(dishes[i].name, dishes[i].price);

        dishCard.appendChild(imgTag);
        dishCard.appendChild(h3Tag);
        dishCard.appendChild(pTag);
        dishCard.appendChild(btnTag);
        menu.appendChild(dishCard);
    }
};
