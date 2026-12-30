var selectedDetailVariant = "";

function selectDetailThumb(imgSrc, thumbEl) {
    var mainImg = document.getElementById("anh-chinh-ct");
    if (mainImg) {
        mainImg.src = imgSrc;
    }
    var thumbs = document.querySelectorAll(".anh-nho");
    for (var i = 0; i < thumbs.length; i++) {
        thumbs[i].classList.remove("active");
    }
    if (thumbEl) {
        thumbEl.classList.add("active");
    }
}

function selectVariantOption(val, btnEl) {
    selectedDetailVariant = val;
    var btns = document.querySelectorAll(".nut-mau");
    for (var i = 0; i < btns.length; i++) {
        btns[i].classList.remove("active");
    }
    if (btnEl) {
        btnEl.classList.add("active");
    }
}

function stepDetailQty(delta) {
    var input = document.getElementById("sl-mua-ct");
    if (!input) return;
    var cur = parseInt(input.value, 10) || 1;
    var next = cur + delta;
    if (next < 1) next = 1;
    if (next > 99) next = 99;
    input.value = next;
}

function switchDetailTab(tabName) {
    var btnInfo = document.getElementById("tab-thong-tin");
    var btnReview = document.getElementById("tab-binh-luan");
    var panelInfo = document.getElementById("khung-thong-tin");
    var panelReview = document.getElementById("khung-binh-luan");
    if (!btnInfo || !btnReview || !panelInfo || !panelReview) return;

    if (tabName === "review") {
        btnReview.classList.add("active");
        btnInfo.classList.remove("active");
        panelReview.style.display = "block";
        panelInfo.style.display = "none";
    } else {
        btnInfo.classList.add("active");
        btnReview.classList.remove("active");
        panelInfo.style.display = "block";
        panelReview.style.display = "none";
    }
}

function submitProductComment(event) {
    if (event) event.preventDefault();
    var nameEl = document.getElementById("ten-nguoi-bl");
    var textEl = document.getElementById("noi-dung-bl");
    var listEl = document.getElementById("ds-binh-luan");
    var errEl = document.getElementById("loi-binh-luan");
    if (!nameEl || !textEl || !listEl) return false;

    var author = nameEl.value.trim();
    var content = textEl.value.trim();
    if (author.length < 2 || content.length < 5) {
        if (errEl) {
            errEl.style.display = "block";
            errEl.innerHTML = "Vui lòng nhập tên (tối thiểu 2 ký tự) và nội dung bình luận (tối thiểu 5 ký tự).";
        }
        return false;
    }
    if (errEl) errEl.style.display = "none";

    var itemDiv = document.createElement("div");
    itemDiv.className = "border-bottom pb-2 mb-2";
    itemDiv.innerHTML =
        '<div class="d-flex justify-content-between"><strong class="text-dark">' +
        author.replace(/</g, "&lt;") +
        '</strong><small class="text-muted">Vừa xong</small></div>' +
        '<p class="mb-0 small text-secondary">' +
        content.replace(/</g, "&lt;") +
        "</p>";
    listEl.insertBefore(itemDiv, listEl.firstChild);
    nameEl.value = "";
    textEl.value = "";
    return false;
}

function initProductDetailPage() {
    var detailRoot = document.getElementById("khung-chi-tiet");
    if (!detailRoot) return;

    var params = new URLSearchParams(window.location.search);
    var pid = params.get("id") || "ck-ute";
    var product = getProductById(pid);
    var basePath = getBasePath();

    document.getElementById("anh-chinh-ct").src = basePath + "images/" + product.image;
    document.getElementById("anh-chinh-ct").alt = product.name;
    document.getElementById("ten-sp-ct").innerHTML = product.name;
    document.getElementById("gia-moi-ct").innerHTML = formatVND(product.price);
    var oldPriceEl = document.getElementById("gia-cu-ct");
    if (oldPriceEl) oldPriceEl.innerHTML = "";
    document.getElementById("nhan-loai-ct").innerHTML = product.variantLabel;
    document.getElementById("mo-ta-day-du").innerHTML = product.fullDesc;
    document.getElementById("ts-chat-lieu").innerHTML = product.material || "Đang cập nhật";
    document.getElementById("ts-kich-thuoc").innerHTML = product.dimensions || "Đang cập nhật";

    var thumbRow = document.getElementById("hang-anh-phu");
    if (thumbRow) {
        if (product.gallery && product.gallery.length > 1) {
            var thHtml = "";
            for (var i = 0; i < product.gallery.length; i++) {
                var gSrc = basePath + "images/" + product.gallery[i];
                thHtml +=
                    '<div class="anh-nho' + (i === 0 ? " active" : "") + '" onclick="selectDetailThumb(\'' + gSrc + '\', this)">' +
                    '<img src="' + gSrc + '" alt="Ảnh góc ' + (i + 1) + '">' +
                    "</div>";
            }
            thumbRow.innerHTML = thHtml;
            thumbRow.style.display = "grid";
        } else {
            thumbRow.innerHTML = "";
            thumbRow.style.display = "none";
        }
    }

    var varBox = document.getElementById("cac-nut-loai");
    if (varBox && product.variants) {
        selectedDetailVariant = product.variants[0];
        var vHtml = "";
        for (var j = 0; j < product.variants.length; j++) {
            var vName = product.variants[j];
            vHtml +=
                '<button type="button" class="nut-mau' + (j === 0 ? " active" : "") + '" onclick="selectVariantOption(\'' + vName + '\', this)">' +
                vName +
                "</button>";
        }
        varBox.innerHTML = vHtml;
    }

    var btnAdd = document.getElementById("nut-bo-gio-ct");
    if (btnAdd) {
        btnAdd.onclick = function () {
            var qtyEl = document.getElementById("sl-mua-ct");
            var qty = qtyEl ? parseInt(qtyEl.value, 10) : 1;
            addToCart(product.id, qty, selectedDetailVariant);
        };
    }

    var relatedBox = document.getElementById("sp-lien-quan");
    if (relatedBox) {
        var relHtml = "";
        var count = 0;
        for (var k = 0; k < PRODUCTS_DATA.length; k++) {
            if (PRODUCTS_DATA[k].id !== product.id && count < 4) {
                relHtml += buildTgpkCellHtml(PRODUCTS_DATA[k]);
                count++;
            }
        }
        relatedBox.innerHTML = relHtml;
    }
}

document.addEventListener("DOMContentLoaded", function () {
    initProductDetailPage();
});
