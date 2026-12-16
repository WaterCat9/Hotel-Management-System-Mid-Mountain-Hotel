function addOrder(dishName, dishPrice) {
    var myOrders = JSON.parse(localStorage.getItem('myOrders') || '[]');
    myOrders.push({
        name: dishName,
        price: dishPrice,
        time: new Date().toLocaleString(),
        restaurant: "TIKKI Restaurant"
    });
    localStorage.setItem('myOrders', JSON.stringify(myOrders));
    alert("Added " + dishName + " to your order — $" + dishPrice);
}
