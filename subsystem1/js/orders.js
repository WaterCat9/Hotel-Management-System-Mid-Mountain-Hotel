var myOrders = JSON.parse(localStorage.getItem('myOrders') || '[]');

function updateOrderList() {
    var container = document.getElementById('orderListContainer');
    if (!container) return;

    if (myOrders.length === 0) {
        container.innerHTML = '<div class="empty-state">You have not ordered any dishes yet</div>';
        return;
    }

    var html = '';
    for (var i = 0; i < myOrders.length; i++) {
        html += '<div class="order-item">';
        html += '<div class="order-details">';
        html += '<h4>' + myOrders[i].name + '</h4>';
        if (myOrders[i].restaurant) {
            html += '<div class="restaurant-name">' + myOrders[i].restaurant + '</div>';
        }
        html += '<div class="time">' + myOrders[i].time + '</div>';
        html += '</div>';
        html += '<div class="order-price">$' + myOrders[i].price + '</div>';
        html += '<button class="btn btn-danger" style="padding:8px 20px; font-size:10px;" onclick="removeOrder(' + i + ')">Cancel</button>';
        html += '</div>';
    }
    container.innerHTML = html;
}

function removeOrder(index) {
    if (confirm('Remove this item from your order?')) {
        myOrders.splice(index, 1);
        localStorage.setItem('myOrders', JSON.stringify(myOrders));
        updateOrderList();
    }
}

window.onload = function() {
    updateOrderList();
};
