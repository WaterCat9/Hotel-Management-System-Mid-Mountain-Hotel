window.onload = function () {
    // 🔥 直接读取上一页存好的金额，永远成功
    let money = localStorage.getItem("realPayAmount");

    // 显示到页面
    document.getElementById("showAmount").innerText = money || "999";
    document.getElementById("showType").innerText = localStorage.getItem("realPayMethod") || "Demo Payment";
};
