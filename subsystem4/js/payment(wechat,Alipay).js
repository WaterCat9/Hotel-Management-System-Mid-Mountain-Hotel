let params = new URLSearchParams(window.location.search);
let amount = params.get("amount") || "0";

// =============================================
// 🔥 把金额永久存起来（下一页直接拿，100%成功）
localStorage.setItem("realPayAmount", amount);
localStorage.setItem(
    "realPayMethod",
    window.location.pathname.toLowerCase().includes("alipay") ? "Alipay" : "WeChat Pay"
);
// =============================================

// 显示到页面
document.getElementById("money").innerText = amount;
