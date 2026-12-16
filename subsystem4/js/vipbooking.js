// 页面加载时自动获取会员折扣后的金额
window.onload = function () {
    let params = new URLSearchParams(window.location.search);
    let amount = params.get("amount");
    if (amount) {
        document.getElementById("totalPrice").value = amount;
        document.getElementById("showMoney").innerText = amount;
    }
};

// 支付逻辑

// 跳微信支付（带折扣后金额）
function goWechat() {
    let price = document.getElementById("totalPrice").value;
    window.location.href = "payment(wechat).html?amount=" + price;
}

// 跳支付宝支付（带折扣后金额）
function goAlipay() {
    let price = document.getElementById("totalPrice").value;
    window.location.href = "payment(Alipay).html?amount=" + price;
}