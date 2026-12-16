// 用来存已预订的记录（简单模拟排期）
let bookingList = [];

// 切换活动自动改价格、服务、时长
function changeActivity() {
    let act = document.getElementById("activity").value;
    let service = document.getElementById("service");
    let timeLong = document.getElementById("timeLong");
    let price = document.getElementById("price");

    if (act === "KTV") {
        service.value = "Small Room";
        timeLong.value = "60";
        price.value = "88";
    } else if (act === "SPA") {
        service.value = "Basic Treatment";
        timeLong.value = "45";
        price.value = "128";
    } else if (act === "Gym") {
        service.value = "Single Entry";
        timeLong.value = "90";
        price.value = "38";
    } else if (act === "Swimming Pool") {
        service.value = "Single Swim";
        timeLong.value = "60";
        price.value = "58";
    } else if (act === "Cards Room") {
        service.value = "Game Session";
        timeLong.value = "120";
        price.value = "98";
    }
}

// 预订 + 冲突检查 + 预订成功自动跳转到支付页
function book() {
    let name = document.getElementById("userName").value.trim();
    let act = document.getElementById("activity").value;
    let time = document.getElementById("bookTime").value;
    let tip = document.getElementById("tip");
    let price = document.getElementById("price").value;

    if (!name) {
        tip.innerHTML = "Please enter your name";
        return;
    }

    // 时段冲突检查
    let hasConflict = bookingList.some(item => item.time === time);
    if (hasConflict) {
        tip.innerHTML = "This time slot is booked, conflict detected";
        return;
    }

    // 存入预订记录
    bookingList.push({
        name: name,
        activity: act,
        time: time
    });

    // 关键：获取价格 跳转到 payment.html 传金额
    let money = document.getElementById("price").value;
    // 延时1秒跳转，看得清提示再跳
    setTimeout(function(){
        window.location.href = "payment.html?amount=" + money;
    }, 1000);
}

// 预订 + 冲突检查 + 预订成功自动跳转到支付页
function vipBook() {
    let name = document.getElementById("userName").value.trim();
    let act = document.getElementById("activity").value;
    let time = document.getElementById("bookTime").value;
    let tip = document.getElementById("tip");
    let price = document.getElementById("price").value;

    if (!name) {
        tip.innerHTML = "Please enter your name";
        return;
    }

    // 时段冲突检查
    let hasConflict = bookingList.some(item => item.time === time);
    if (hasConflict) {
        tip.innerHTML = "This time slot is booked, conflict detected";
        return;
    }

    // 存入预订记录
    bookingList.push({
        name: name,
        activity: act,
        time: time
    });

    // 关键：获取价格 跳转到 vippayment.html 传金额
    let money = document.getElementById("price").value;
    // 延时1秒跳转，看得清提示再跳
    setTimeout(function(){
        window.location.href = "vip.html?amount=" + money;
    }, 1000);
}