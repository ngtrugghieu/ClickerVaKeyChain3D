var PRODUCTS_DATA = [
    {
        id: "mk-chon-xam",
        name: "Móc Khóa Chồn Xám 3D",
        category: "keychain",
        categoryLabel: "Móc Khóa 3D",
        price: 30000,
        image: "moc-khoa-chon-xam.jpg",
        gallery: ["moc-khoa-chon-xam.jpg"],
        variantLabel: "Phối màu:",
        variants: ["Xám Phối Trắng"],
        material: "Nhựa an toàn, thân thiện môi trường",
        dimensions: "9.0 x 3.5 x 2.2 cm",
        shortDesc: "Móc khóa chồn xám in 3D.",
        fullDesc: "Móc Khóa Chồn Xám in 3D."
    },
    {
        id: "mk-chon-hong",
        name: "Móc Khóa Chồn Hồng 3D",
        category: "keychain",
        categoryLabel: "Móc Khóa 3D",
        price: 30000,
        image: "moc-khoa-chon-hong.jpg",
        gallery: ["moc-khoa-chon-hong.jpg"],
        variantLabel: "Phối màu:",
        variants: ["Hồng Pastel - Trắng"],
        material: "Phối 2 màu Hồng Pastel & Trắng sữa",
        dimensions: "9.0 x 3.5 x 2.2 cm",
        shortDesc: "Móc khóa chồn hồng pastel phối trắng in 3D.",
        fullDesc: "Móc Khóa Chồn Hồng in 3D."
    },
    {
        id: "mk-rong-trang",
        name: "Móc Khóa Rồng Trắng 3D",
        category: "keychain",
        categoryLabel: "Móc Khóa 3D",
        price: 30000,
        image: "moc-khoa-rong-trang.jpg",
        gallery: ["moc-khoa-rong-trang.jpg"],
        variantLabel: "Phối màu:",
        variants: ["Trắng Ngọc Trai - Mắt Ngọc"],
        material: "Trắng ngọc trai & Xanh Cyan",
        dimensions: "9.5 x 4.5 x 2.5 cm",
        shortDesc: "Móc khóa rồng trắng mắt xanh ngọc in 3D.",
        fullDesc: "Móc Khóa Rồng Trắng in 3D."
    },
    {
        id: "mk-ca-nham-voi",
        name: "Móc Khóa Cá Nhám Voi 3D",
        category: "keychain",
        categoryLabel: "Móc Khóa 3D",
        price: 30000,
        image: "moc-khoa-ca-nham-voi.jpg",
        gallery: ["moc-khoa-ca-nham-voi.jpg"],
        variantLabel: "Phối màu:",
        variants: ["Xanh Biển Chấm Trắng"],
        material: "Xanh đại dương phối chấm trắng & hồng",
        dimensions: "7.5 x 3.8 x 2.4 cm",
        shortDesc: "Cá nhám voi xanh biển chấm bi trắng in 3D.",
        fullDesc: "Móc Khóa Cá Nhám Voi in 3D."
    },
    {
        id: "ck-ute",
        name: "Clicker UTE",
        category: "clicker",
        categoryLabel: "Clicker 3D",
        price: 40000,
        image: "clicker-ute.jpg",
        gallery: ["clicker-ute.jpg"],
        variantLabel: "Loại Switch:",
        variants: ["Blue Switch", "Brown Switch", "Red Switch"],
        material: "Khung & Keycap in 3D",
        dimensions: "8.2 x 2.2 x 2.6 cm",
        shortDesc: "Clicker in 3D chữ U - T - E.",
        fullDesc: "Clicker UTE in 3D."
    },
    {
        id: "ck-ctxh",
        name: "Clicker CTXH",
        category: "clicker",
        categoryLabel: "Clicker 3D",
        price: 40000,
        image: "clicker-ctxh.jpg",
        gallery: ["clicker-ctxh.jpg"],
        variantLabel: "Loại Switch:",
        variants: ["Blue Switch", "Brown Switch", "Red Switch"],
        material: "Khung & Keycap in 3D",
        dimensions: "8.2 x 2.2 x 2.6 cm",
        shortDesc: "Clicker in 3D chữ C - T - X - H.",
        fullDesc: "Clicker CTXH in 3D."
    }
];

var STORAGE_KEY_CART = "ck3d_shopping_cart_v1";

function getBasePath() {
    var path = window.location.pathname;
    if (path.indexOf("/pages/") !== -1) {
        return "../";
    }
    return "";
}

function formatVND(amount) {
    var num = Number(amount) || 0;
    return num.toLocaleString("vi-VN") + " VND";
}

function getProductById(productId) {
    for (var i = 0; i < PRODUCTS_DATA.length; i++) {
        if (PRODUCTS_DATA[i].id === productId) {
            return PRODUCTS_DATA[i];
        }
    }
    return PRODUCTS_DATA[0];
}

function handleHeaderSearch(event) {
    var input = document.getElementById("o-tim-sp");
    if (!input) return true;
    var q = input.value.trim();
    var catalogEl = document.getElementById("khung-tat-ca-sp");

    if (catalogEl && typeof renderCatalogGrid === "function") {
        if (event) event.preventDefault();
        var pageSearch = document.getElementById("o-tim-trang-sp");
        if (pageSearch) {
            pageSearch.value = q;
        }
        renderCatalogGrid();
        catalogEl.scrollIntoView({ behavior: "smooth", block: "start" });
        return false;
    }

    if (event) event.preventDefault();
    var basePath = getBasePath();
    window.location.href = basePath + "pages/products.html" + (q ? "?q=" + encodeURIComponent(q) : "");
    return false;
}

function getCart() {
    try {
        var raw = localStorage.getItem(STORAGE_KEY_CART);
        if (!raw) return [];
        var parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
        return [];
    }
}

function saveCart(cart) {
    try {
        localStorage.setItem(STORAGE_KEY_CART, JSON.stringify(cart));
    } catch (e) {

    }
    updateCartBadge();
}

function updateCartBadge() {
    var cart = getCart();
    var totalQty = 0;
    for (var i = 0; i < cart.length; i++) {
        totalQty += parseInt(cart[i].qty, 10) || 0;
    }
    var badges = document.querySelectorAll(".dem-gio");
    for (var j = 0; j < badges.length; j++) {
        badges[j].innerHTML = totalQty;
    }
}

function showCartToast(message) {
    var toastEl = document.getElementById("thong-bao-nho");
    if (!toastEl) {
        toastEl = document.createElement("div");
        toastEl.id = "thong-bao-nho";
        toastEl.className = "thong-bao-gio";
        document.body.appendChild(toastEl);
    }
    toastEl.innerHTML = message;
    toastEl.style.display = "block";

    if (window.ckToastTimer) {
        clearTimeout(window.ckToastTimer);
    }
    window.ckToastTimer = setTimeout(function () {
        toastEl.style.display = "none";
    }, 2600);
}

function addToCart(productId, quantity, switchNote) {
    var product = getProductById(productId);
    if (!product) return;
    var qtyToAdd = parseInt(quantity, 10);
    if (isNaN(qtyToAdd) || qtyToAdd < 1) qtyToAdd = 1;

    var selectedOption = switchNote || (product.variants && product.variants[0]) || "Tiêu chuẩn";

    var cart = getCart();
    var found = false;
    for (var i = 0; i < cart.length; i++) {
        if (cart[i].id === product.id && cart[i].option === selectedOption) {
            cart[i].qty += qtyToAdd;
            found = true;
            break;
        }
    }
    if (!found) {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            option: selectedOption,
            qty: qtyToAdd
        });
    }
    saveCart(cart);
    showCartToast("Đã thêm <b>" + qtyToAdd + "x " + product.name + "</b> vào giỏ hàng!");
}

function buildTgpkCellHtml(product) {
    var basePath = getBasePath();
    var detailUrl = basePath + "pages/product-detail.html?id=" + product.id;
    var imgUrl = basePath + "images/" + product.image;

    return (
        '<article class="o-sp">' +
        '<div class="khung-anh">' +
        '<a href="' + detailUrl + '">' +
        '<img src="' + imgUrl + '" alt="' + product.name + '" class="anh-sp">' +
        "</a></div>" +
        '<div class="flex-grow-1 d-flex flex-column">' +
        '<h3 class="ten-sp"><a href="' + detailUrl + '">' + product.name + "</a></h3>" +
        '<div class="dong-gia">Giá: <span class="gia-do">' + formatVND(product.price) + "</span></div>" +
        '<div class="cum-nut">' +
        '<a href="' + detailUrl + '" class="nut-chi-tiet">Chi tiết</a>' +
        '<button type="button" class="nut-mua" onclick="addToCart(\'' + product.id + '\', 1)">+ Giỏ hàng</button>' +
        "</div></div></article>"
    );
}

function openQuickViewModal(productId) {
    var product = getProductById(productId);
    var modalEl = document.getElementById("hop-xem-nhanh");
    if (!product || !modalEl) return;

    var basePath = getBasePath();
    document.getElementById("xn-ten").innerHTML = product.name;
    document.getElementById("xn-loai").innerHTML = product.categoryLabel;
    document.getElementById("xn-gia").innerHTML = formatVND(product.price);
    document.getElementById("xn-mota").innerHTML = product.fullDesc;
    document.getElementById("xn-chatlieu").innerHTML = product.material || "Đang cập nhật";
    document.getElementById("xn-kichthuoc").innerHTML = product.dimensions || "Đang cập nhật";
    document.getElementById("xn-anh").src = basePath + "images/" + product.image;
    document.getElementById("xn-anh").alt = product.name;
    document.getElementById("xn-link-ct").href = basePath + "pages/product-detail.html?id=" + product.id;

    var addBtn = document.getElementById("xn-nut-mua");
    addBtn.onclick = function () {
        addToCart(product.id, 1);
        var instance = bootstrap.Modal.getInstance(modalEl);
        if (instance) instance.hide();
    };

    var modal = bootstrap.Modal.getOrCreateInstance(modalEl);
    modal.show();
}

function setFieldError(inputId, errorId, message) {
    var inputEl = document.getElementById(inputId);
    var errEl = document.getElementById(errorId);
    if (!inputEl || !errEl) return false;

    if (message) {
        inputEl.classList.add("o-bi-loi");
        errEl.innerHTML = message;
        errEl.style.display = "block";
        return false;
    } else {
        inputEl.classList.remove("o-bi-loi");
        errEl.innerHTML = "";
        errEl.style.display = "none";
        return true;
    }
}

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidPhone(phone) {
    return /^(0|\+84)[0-9]{8,10}$/.test(phone.replace(/\s+/g, ""));
}

function initBackToTop() {
    var btn = document.getElementById("nut-len-troi");
    if (!btn) return;
    window.addEventListener("scroll", function () {
        if (document.body.scrollTop > 260 || document.documentElement.scrollTop > 260) {
            btn.style.display = "block";
        } else {
            btn.style.display = "none";
        }
    });
    btn.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}

document.addEventListener("DOMContentLoaded", function () {
    updateCartBadge();
    initBackToTop();

    var params = new URLSearchParams(window.location.search);
    var urlQuery = params.get("q");
    if (urlQuery) {
        var headerInput = document.getElementById("o-tim-sp");
        if (headerInput) headerInput.value = urlQuery;
    }
});
