// 会员价格配置
let priceList = {
  KTV: 88,
  SPA: 128,
  Gym: 38
};

// 折扣
let discountList = {
  "Regular Member": 0.95,
  "Silver Member": 0.90,
  "Gold Member": 0.85
};

// 消费记录
let recordList = [];

// 会员预订 + 计算最终价格 + 跳转到 vipbooking.html
function bookWithMember() {
  let userName = document.getElementById("userName").value.trim();
  let level = document.getElementById("level").value;
  let points = parseInt(document.getElementById("points").value);
  let activity = document.getElementById("activity").value;
  let usePoints = parseInt(document.getElementById("usePoints").value) || 0;

  let tip = document.getElementById("tip");

  if (!userName) {
    tip.innerText = "Please enter your name";
    return;
  }

  // 原价
  let originalPrice = priceList[activity];

  // 折扣价
  let discountPrice = originalPrice * discountList[level];

  // 积分抵扣 100积分 = 10元
  let deduct = Math.min(usePoints, points) / 10;

  // 最终价格
  let finalPrice = Math.max(discountPrice - deduct, 0);

  // 保存记录
  recordList.push({
    name: userName,
    activity: activity,
    pay: finalPrice
  });

  // ==============================
  // 【关键修改】跳转到 vipbooking.html 并带金额
  // ==============================
  setTimeout(() => {
    window.location.href = "vipbooking.html?amount=" + finalPrice.toFixed(2);
  }, 1500);
}

// 查看消费记录
function showRecord() {
  let tip = document.getElementById("tip");
  if (recordList.length === 0) {
    tip.innerText = "No records found";
    return;
  }

  let html = "=== Booking Records ===<br>";
  recordList.forEach((item, index) => {
    html += `${index + 1}. ${item.activity} - ${item.pay} CNY<br>`;
  });
  tip.innerHTML = html;
}