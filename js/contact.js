function validateContactForm(event) {
    if (event) event.preventDefault();
    var isValid = true;
    var nameVal = document.getElementById("ten-lien-he").value.trim();
    var emailVal = document.getElementById("email-lien-he").value.trim();
    var phoneVal = document.getElementById("sdt-lien-he").value.trim();
    var msgVal = document.getElementById("loi-nhan-lh").value.trim();

    if (nameVal.length < 2) {
        setFieldError("ten-lien-he", "loi-ten-lh", "Vui lòng nhập họ và tên của bạn (tối thiểu 2 ký tự).");
        isValid = false;
    } else setFieldError("ten-lien-he", "loi-ten-lh", "");

    if (!isValidEmail(emailVal)) {
        setFieldError("email-lien-he", "loi-email-lh", "Vui lòng nhập địa chỉ email hợp lệ (VD: sinhvien@hcmute.edu.vn).");
        isValid = false;
    } else setFieldError("email-lien-he", "loi-email-lh", "");

    if (!isValidPhone(phoneVal)) {
        setFieldError("sdt-lien-he", "loi-sdt-lh", "Vui lòng nhập số điện thoại hợp lệ gồm 10 chữ số.");
        isValid = false;
    } else setFieldError("sdt-lien-he", "loi-sdt-lh", "");

    if (msgVal.length < 10) {
        setFieldError("loi-nhan-lh", "loi-noi-dung-lh", "Vui lòng nhập nội dung lời nhắn chi tiết (tối thiểu 10 ký tự).");
        isValid = false;
    } else setFieldError("loi-nhan-lh", "loi-noi-dung-lh", "");

    var successBox = document.getElementById("bao-lien-he-ok");
    if (isValid && successBox) {
        successBox.style.display = "block";
        successBox.innerHTML =
            "<strong>Gửi liên hệ thành công!</strong> Cảm ơn <b>" + nameVal +
            "</b>, đội ngũ Clicker & KeyChain 3D tại Thủ Đức sẽ phản hồi qua email <b>" + emailVal + "</b> trong 24 giờ.";
        document.getElementById("form-lien-he").reset();
    }
    return false;
}
