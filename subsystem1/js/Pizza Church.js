function addOrder(dishName, dishPrice) {
    var myOrders = JSON.parse(localStorage.getItem('myOrders') || '[]');
    myOrders.push({
        name: dishName,
        price: dishPrice,
        time: new Date().toLocaleString(),
        restaurant: "Pizza Church"
    });
    localStorage.setItem('myOrders', JSON.stringify(myOrders));
    alert("Added " + dishName + " to your order — $" + dishPrice);
}
