var statsInterval = null;

function checkLogin() {
    var username = document.getElementById('username').value;
    var password = document.getElementById('password').value;

    if (username === 'Mid-mountain' && password === '123456') {
        localStorage.setItem('statsLoggedIn', 'true');
        document.getElementById('loginPage').style.display = 'none';
        document.getElementById('statsPage').style.display = 'block';
        updateStats();
        if (statsInterval) clearInterval(statsInterval);
        statsInterval = setInterval(updateStats, 3000);
    } else {
        alert('Invalid credentials. Please try again.');
    }
}

function logout() {
    localStorage.removeItem('statsLoggedIn');
    document.getElementById('statsPage').style.display = 'none';
    document.getElementById('loginPage').style.display = 'block';
    if (statsInterval) {
        clearInterval(statsInterval);
        statsInterval = null;
    }
}

function updateStats() {
    // Merge current orders with paid (archived) orders for complete stats
    var currentOrders = JSON.parse(localStorage.getItem('myOrders') || '[]');
    var paidOrders = JSON.parse(localStorage.getItem('paidOrders') || '[]');
    var myOrders = currentOrders.concat(paidOrders);
    var bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
    var reviews = JSON.parse(localStorage.getItem('reviews') || '[]');

    // Orders count
    setText('ordersToday', myOrders.length);
    setText('ordersTodayDetail', myOrders.length);

    // Most popular dish
    var popularName = '—';
    if (myOrders.length > 0) {
        var dishCount = {};
        for (var i = 0; i < myOrders.length; i++) {
            var name = myOrders[i].name;
            dishCount[name] = (dishCount[name] || 0) + 1;
        }
        var maxCount = 0;
        for (var dish in dishCount) {
            if (dishCount[dish] > maxCount) {
                maxCount = dishCount[dish];
                popularName = dish;
            }
        }
    }
    setText('mostPopular', popularName);
    setText('mostPopularDetail', popularName);

    // Revenue
    var totalMoney = 0;
    for (var i = 0; i < myOrders.length; i++) {
        var price = parseFloat(myOrders[i].price);
        if (!isNaN(price)) totalMoney += price;
    }
    setText('moneyMade', '$' + totalMoney.toFixed(2));
    setText('moneyMadeDetail', '$' + totalMoney.toFixed(2));

    // Satisfaction
    if (reviews.length === 0) {
        setText('happyCustomers', '—');
        setText('happyCustomersDetail', '—');
    } else {
        var totalScore = 0;
        for (var j = 0; j < reviews.length; j++) {
            totalScore += (reviews[j].foodScore + reviews[j].serviceScore) / 2;
        }
        var percentage = Math.round((totalScore / reviews.length / 5) * 100);
        setText('happyCustomers', percentage + '%');
        setText('happyCustomersDetail', percentage + '%');
    }

    // Recent bookings
    var bookingsListDiv = document.getElementById('bookingsList');
    if (bookingsListDiv) {
        if (bookings.length === 0) {
            bookingsListDiv.innerHTML = '<p style="color:rgba(232,213,160,0.35); line-height:2;">No bookings yet</p>';
        } else {
            var html = '';
            for (var k = 0; k < bookings.length; k++) {
                html += '<div style="padding:15px; border-bottom:1px solid rgba(201,168,76,0.08); margin-bottom:10px;">';
                html += '<strong style="font-size:18px; color:#FFF;">' + bookings[k].name + '</strong><br>';
                html += '<span style="color:rgba(232,213,160,0.6);">' + bookings[k].restaurant + ' | ' + bookings[k].people + '</span><br>';
                html += '<small style="color:rgba(232,213,160,0.35);">' + bookings[k].datetime + '</small>';
                if (bookings[k].notes) {
                    html += '<br><small style="color:rgba(232,213,160,0.5); font-style:italic;">' + bookings[k].notes + '</small>';
                }
                html += '</div>';
            }
            bookingsListDiv.innerHTML = html;
        }
    }
}

function setText(id, value) {
    var el = document.getElementById(id);
    if (el) el.textContent = value;
}

// Auto-show stats + start interval if already logged in
// Uses DOMContentLoaded (fast) instead of window.onload (slow — waits for all images)
document.addEventListener('DOMContentLoaded', function() {
    if (localStorage.getItem('statsLoggedIn') === 'true') {
        document.getElementById('loginPage').style.display = 'none';
        document.getElementById('statsPage').style.display = 'block';
        updateStats();
        statsInterval = setInterval(updateStats, 3000);
    }
});
