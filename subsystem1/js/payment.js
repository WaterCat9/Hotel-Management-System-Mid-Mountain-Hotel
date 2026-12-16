var myOrders = JSON.parse(localStorage.getItem('myOrders') || '[]');

function updatePaymentDisplay() {
    var paymentListDiv = document.getElementById('paymentOrderList');
    if (!paymentListDiv) return;

    if (myOrders.length === 0) {
        paymentListDiv.innerHTML = '<p style="color:rgba(232,213,160,0.35); text-align:center; padding:15px;">No orders yet</p>';
        document.getElementById('subtotalAmount').textContent = '$0.00';
        document.getElementById('totalAmount').textContent = '$0.00';
        return;
    }

    var html = '';
    var subtotal = 0;

    for (var i = 0; i < myOrders.length; i++) {
        var priceNumber = parseFloat(myOrders[i].price);
        if (!isNaN(priceNumber)) {
            subtotal += priceNumber;
        }
        html += '<div class="order-line">';
        html += '<span>' + myOrders[i].name + (myOrders[i].restaurant ? ' <small style="color:rgba(232,213,160,0.4)">(' + myOrders[i].restaurant + ')</small>' : '') + '</span>';
        html += '<span>$' + myOrders[i].price + '</span>';
        html += '</div>';
    }

    paymentListDiv.innerHTML = html;
    document.getElementById('subtotalAmount').textContent = '$' + subtotal.toFixed(2);
    calculateTotal();
}

function calculateTotal() {
    var subtotalText = document.getElementById('subtotalAmount').textContent.replace('$', '');
    var subtotal = parseFloat(subtotalText);
    var discountValue = document.getElementById('discountSelect').value;
    var total = subtotal;

    if (discountValue === '10') {
        total = subtotal * 0.9;
    } else if (discountValue === '15') {
        total = subtotal * 0.85;
    } else if (discountValue === '20') {
        total = subtotal - 20;
        if (total < 0) total = 0;
    }

    document.getElementById('totalAmount').textContent = '$' + total.toFixed(2);
}

function processPayment() {
    if (myOrders.length === 0) {
        alert('You have no orders to pay for.');
        return;
    }

    var totalAmount = document.getElementById('totalAmount').textContent;
    var method = document.getElementById('paymentMethod').value;
    var methodNames = { wechat: 'WeChat Pay', alipay: 'Alipay', bank: 'Bank Card', cash: 'Cash' };

    if (confirm('Confirm payment of ' + totalAmount + ' via ' + (methodNames[method] || method) + '?')) {
        alert('Payment successful! Thank you for dining with us.');
        // Archive paid orders so stats can still see them
        var paidOrders = JSON.parse(localStorage.getItem('paidOrders') || '[]');
        for (var i = 0; i < myOrders.length; i++) {
            myOrders[i].paidAt = new Date().toLocaleString();
            paidOrders.push(myOrders[i]);
        }
        localStorage.setItem('paidOrders', JSON.stringify(paidOrders));
        // Clear current orders for next customer
        myOrders = [];
        localStorage.setItem('myOrders', JSON.stringify(myOrders));
        updatePaymentDisplay();
    }
}

window.onload = function() {
    updatePaymentDisplay();
};
