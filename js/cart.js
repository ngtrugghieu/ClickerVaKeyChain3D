function updateTotal() {
    var cartBody = document.getElementById("than-bang-gio");
    if (!cartBody) return;
    var cart = getCart();
    var basePath = getBasePath();
    var subtotal = 0;

    if (cart.length === 0) {
        cartBody.innerHTML =
            '<tr><td colspan="5" class="text-center py-5">' +
            '<p class="mb-3 text-muted">Giỏ hàng của bạn hiện đang trống.</p>' +
            '<a href="' + basePath + 'pages/products.html" class="btn btn-primary btn-sm">Khám phá sản phẩm ngay</a>' +
            "</td></tr>";
    } else {
        var rowsHtml = "";
        for (var i = 0; i < cart.length; i++) {
            var item = cart[i];
            var lineTotal = item.price * item.qty;
            subtotal += lineTotal;
            rowsHtml +=
                "<tr>" +
                '<td class="align-middle">' +
                '<div class="d-flex align-items-center gap-3">' +
                '<img src="' + basePath + "images/" + item.image + '" alt="' + item.name + '" width="62" height="62" class="rounded-0 border object-fit-cover">' +
                "<div>" +
                '<strong class="d-block text-dark">' + item.name + "</strong>" +
                '<small class="text-muted">Phân loại: ' + item.option + "</small>" +
                "</div></div></td>" +
                '<td class="align-middle fw-bold text-danger">' + formatVND(item.price) + "</td>" +
                '<td class="align-middle">' +
                '<div class="cum-sl">' +
                '<button type="button" class="nut-tang-giam" onclick="changeCartQty(' + i + ', -1)" aria-label="Giảm">-</button>' +
                '<input type="text" class="so-mua" value="' + item.qty + '" readonly aria-label="Số lượng">' +
                '<button type="button" class="nut-tang-giam" onclick="changeCartQty(' + i + ', 1)" aria-label="Tăng">+</button>' +
                "</div></td>" +
                '<td class="align-middle fw-bold text-danger">' + formatVND(lineTotal) + "</td>" +
                '<td class="align-middle text-end">' +
                '<button type="button" class="btn btn-outline-danger btn-sm" onclick="removeCartItem(' + i + ')">Xóa</button>' +
                "</td></tr>";
        }
        cartBody.innerHTML = rowsHtml;
    }

    var shippingFee = subtotal === 0 || subtotal >= 100000 ? 0 : 15000;
    var grandTotal = subtotal + shippingFee;

    var subEl = document.getElementById("tien-hang");
    var shipEl = document.getElementById("tien-ship");
    var totalEl = document.getElementById("tong-cong");

    if (subEl) subEl.innerHTML = formatVND(subtotal);
    if (shipEl) shipEl.innerHTML = shippingFee === 0 ? "Miễn phí (0 VND)" : formatVND(shippingFee);
    if (totalEl) totalEl.innerHTML = formatVND(grandTotal);
}

function changeCartQty(index, delta) {
    var cart = getCart();
    if (!cart[index]) return;
    var nextQty = cart[index].qty + delta;
    if (nextQty <= 0) {
        cart.splice(index, 1);
    } else {
        cart[index].qty = nextQty;
    }
    saveCart(cart);
    updateTotal();
}

function removeCartItem(index) {
    var cart = getCart();
    cart.splice(index, 1);
    saveCart(cart);
    updateTotal();
}

function clearAllCart() {
    saveCart([]);
    updateTotal();
}

function validateCheckoutForm(event) {
    if (event) event.preventDefault();
    var cart = getCart();
    var alertBox = document.getElementById("bao-dat-thanh-cong");

    if (cart.length === 0) {
        alert("Giỏ hàng của bạn đang trống! Vui lòng chọn ít nhất 1 sản phẩm trước khi đặt hàng.");
        return false;
    }

    var isValid = true;
    var fullName = document.getElementById("ten-nguoi-nhan").value.trim();
    var phone = document.getElementById("sdt-nguoi-nhan").value.trim();
    var email = document.getElementById("email-nguoi-nhan").value.trim();

    if (fullName.length < 2) {
        setFieldError("ten-nguoi-nhan", "loi-ten-nhan", "Vui lòng nhập họ và tên người nhận hàng.");
        isValid = false;
    } else setFieldError("ten-nguoi-nhan", "loi-ten-nhan", "");

    if (!isValidPhone(phone)) {
        setFieldError("sdt-nguoi-nhan", "loi-sdt-nhan", "Vui lòng nhập số điện thoại người nhận hợp lệ.");
        isValid = false;
    } else setFieldError("sdt-nguoi-nhan", "loi-sdt-nhan", "");

    if (!isValidEmail(email)) {
        setFieldError("email-nguoi-nhan", "loi-email-nhan", "Vui lòng nhập một địa chỉ email hợp lệ.");
        isValid = false;
    } else setFieldError("email-nguoi-nhan", "loi-email-nhan", "");

    if (isValid) {
        var orderCode = "CK3D-" + Math.floor(100000 + Math.random() * 900000);
        clearAllCart();
        document.getElementById("form-dat-hang").reset();
        if (alertBox) {
            alertBox.style.display = "block";
            alertBox.innerHTML =
                "<strong>Đặt hàng thành công!</strong> Mã đơn hàng của bạn là <b>" + orderCode +
                "</b>. Cảm ơn <b>" + fullName + "</b> đã ủng hộ dự án Clicker & KeyChain 3D!";
        }
    }
    return false;
}

document.addEventListener("DOMContentLoaded", function () {
    updateTotal();
});
