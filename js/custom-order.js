function calculateCustomEstimate() {
    var typeEl = document.getElementById("loai-dat-in");
    var qtyEl = document.getElementById("sl-dat-in");
    var outEl = document.getElementById("gia-du-kien");
    if (!typeEl || !qtyEl || !outEl) return;

    var unitPrice = typeEl.value === "clicker" ? 40000 : 30000;
    var qty = parseInt(qtyEl.value, 10);
    if (isNaN(qty) || qty < 1) qty = 1;

    var discount = qty >= 10 ? 0.1 : 0;
    var total = Math.round(unitPrice * qty * (1 - discount));
    outEl.innerHTML = formatVND(total) + (discount > 0 ? " (Đã giảm 10% đơn CLB >= 10 món)" : "");
}

function validateCustomOrderForm(event) {
    if (event) event.preventDefault();
    var isValid = true;
    var nameVal = document.getElementById("ten-khach-in").value.trim();
    var phoneVal = document.getElementById("sdt-khach-in").value.trim();
    var emailVal = document.getElementById("email-khach-in").value.trim();
    var textVal = document.getElementById("chu-khac-in").value.trim();
    var qtyVal = parseInt(document.getElementById("sl-dat-in").value, 10);

    if (nameVal.length < 2) {
        setFieldError("ten-khach-in", "loi-ten-dat-in", "Vui lòng nhập họ tên người đặt hàng.");
        isValid = false;
    } else setFieldError("ten-khach-in", "loi-ten-dat-in", "");

    if (!isValidPhone(phoneVal)) {
        setFieldError("sdt-khach-in", "loi-sdt-dat-in", "Vui lòng nhập số điện thoại liên hệ hợp lệ.");
        isValid = false;
    } else setFieldError("sdt-khach-in", "loi-sdt-dat-in", "");

    if (!isValidEmail(emailVal)) {
        setFieldError("email-khach-in", "loi-email-dat-in", "Vui lòng nhập địa chỉ email hợp lệ.");
        isValid = false;
    } else setFieldError("email-khach-in", "loi-email-dat-in", "");

    if (textVal.length < 1 || textVal.length > 15) {
        setFieldError("chu-khac-in", "loi-chu-khac-in", "Vui lòng nhập chữ khắc trên phím hoặc tên mẫu thú (1 - 15 ký tự).");
        isValid = false;
    } else setFieldError("chu-khac-in", "loi-chu-khac-in", "");

    if (isNaN(qtyVal) || qtyVal < 1 || qtyVal > 500) {
        setFieldError("sl-dat-in", "loi-sl-dat-in", "Số lượng đặt in phải từ 1 đến 500 sản phẩm.");
        isValid = false;
    } else setFieldError("sl-dat-in", "loi-sl-dat-in", "");

    var resultBox = document.getElementById("bao-dat-in-ok");
    if (isValid && resultBox) {
        resultBox.style.display = "block";
        resultBox.innerHTML =
            "<strong>Đã gửi yêu cầu đặt in 3D thành công!</strong> Mẫu <b>" + textVal.toUpperCase() +
            "</b> (Số lượng: " + qtyVal + ") đã được ghi nhận tại xưởng Thủ Đức.";
        document.getElementById("form-dat-in").reset();
        calculateCustomEstimate();
    }
    return false;
}

document.addEventListener("DOMContentLoaded", function () {
    calculateCustomEstimate();
});
