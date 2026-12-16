// 保存交易记录
let order = {
  price: 0,
  payType: "",
  payMode: "",
  deposit: 0,
  isPaid: false
};

// 页面加载时自动获取从预订页传过来的金额
window.onload = function () {
  let params = new URLSearchParams(window.location.search);
  let amount = params.get("amount");

  // 把金额放进输入框
  if (amount) {
    document.getElementById("totalPrice").value = amount;
    document.getElementById("showMoney").innerText = amount;
  }
};

// 支付处理
function pay() {
  let price = parseFloat(document.getElementById("totalPrice").value);
  let payType = document.getElementById("payType").value;
  let payMode = document.getElementById("payMode").value;
  let deposit = parseFloat(document.getElementById("deposit").value);
  let tip = document.getElementById("tip");

  if (!price || isNaN(price)) {
    tip.innerText = "订单金额异常，无法支付";
    return;
  }

  // 保存订单
  order.price = price;
  order.payType = payType;
  order.payMode = payMode;
  order.deposit = deposit;
  order.isPaid = true;

  let showDeposit = payMode === "支付押金" ? "押金：" + deposit + "元" : "";

  tip.innerHTML = `支付处理成功<br>
    支付方式：${payType}<br>
    支付模式：${payMode}<br>
    消费金额：${price}元<br>
    ${showDeposit}<br>
    交易已完成，可查看账单发票
  `;
}


// 跳转到微信支付页面
function goWechat() {
    let price = document.getElementById("totalPrice").value;
    window.location.href = "payment(wechat).html?amount=" + price;
}

// 跳转到支付宝支付页面
function goAlipay() {
  let price = document.getElementById("totalPrice").value;
  window.location.href = "payment(Alipay).html?amount=" + price;
}
