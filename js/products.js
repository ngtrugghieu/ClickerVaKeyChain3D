var currentCategoryFilter = "all";
var currentMaxPrice = 100000;

function renderCatalogGrid() {
    var container = document.getElementById("khung-tat-ca-sp");
    if (!container) return;

    var searchInput = document.getElementById("o-tim-trang-sp");
    var sortSelect = document.getElementById("chon-sap-xep");
    var keyword = searchInput ? searchInput.value.trim().toLowerCase() : "";
    var sortBy = sortSelect ? sortSelect.value : "featured";

    var filtered = [];
    for (var i = 0; i < PRODUCTS_DATA.length; i++) {
        var p = PRODUCTS_DATA[i];
        var matchCat = currentCategoryFilter === "all" || p.category === currentCategoryFilter;
        var matchPrice = p.price <= currentMaxPrice;
        var matchKeyword =
            keyword === "" ||
            p.name.toLowerCase().indexOf(keyword) !== -1 ||
            p.shortDesc.toLowerCase().indexOf(keyword) !== -1;

        if (matchCat && matchPrice && matchKeyword) {
            filtered.push(p);
        }
    }

    if (sortBy === "price-asc") {
        filtered.sort(function (a, b) { return a.price - b.price; });
    } else if (sortBy === "price-desc") {
        filtered.sort(function (a, b) { return b.price - a.price; });
    } else if (sortBy === "name-asc") {
        filtered.sort(function (a, b) { return a.name.localeCompare(b.name, "vi"); });
    }

    var countLabel = document.getElementById("dem-ket-qua");
    if (countLabel) {
        countLabel.innerHTML = "Hiển thị <b>" + filtered.length + "</b> trên 6 sản phẩm thực tế";
    }

    var ribbonTitle = document.getElementById("ten-muc-sp");
    if (ribbonTitle) {
        if (currentCategoryFilter === "keychain") {
            ribbonTitle.innerHTML = "MÓC KHÓA 3D";
        } else if (currentCategoryFilter === "clicker") {
            ribbonTitle.innerHTML = "CLICKER";
        } else {
            ribbonTitle.innerHTML = "DANH MỤC SẢN PHẨM CHÍNH THỨC";
        }
    }

    if (filtered.length === 0) {
        container.innerHTML =
            '<div class="w-100 p-4 text-center text-muted border-end border-bottom">' +
            "Không tìm thấy sản phẩm phù hợp với từ khóa hoặc bộ lọc hiện tại. Vui lòng thử lại!" +
            "</div>";
        return;
    }

    var html = "";
    for (var j = 0; j < filtered.length; j++) {
        html += buildTgpkCellHtml(filtered[j]);
    }
    container.innerHTML = html;
}

function setCategoryFilter(category, btnElement) {
    currentCategoryFilter = category;
    var buttons = document.querySelectorAll(".loc-loai");
    for (var i = 0; i < buttons.length; i++) {
        buttons[i].classList.remove("active");
    }
    if (btnElement) {
        btnElement.classList.add("active");
    }
    renderCatalogGrid();
}

function setPriceFilter(maxVal) {
    currentMaxPrice = parseInt(maxVal, 10) || 100000;
    var priceOut = document.getElementById("hien-thi-khoang-gia");
    if (priceOut) {
        priceOut.innerHTML = formatVND(currentMaxPrice);
    }
    renderCatalogGrid();
}

function toggleCatalogView(mode) {
    var grid = document.getElementById("khung-tat-ca-sp");
    var btnGrid = document.getElementById("nut-xem-luoi");
    var btnList = document.getElementById("nut-xem-hang");
    if (!grid) return;

    if (mode === "list") {
        grid.classList.add("xem-kieu-list");
        if (btnList) btnList.classList.add("active");
        if (btnGrid) btnGrid.classList.remove("active");
    } else {
        grid.classList.remove("xem-kieu-list");
        if (btnGrid) btnGrid.classList.add("active");
        if (btnList) btnList.classList.remove("active");
    }
}

document.addEventListener("DOMContentLoaded", function () {
    var params = new URLSearchParams(window.location.search);
    var urlCat = params.get("cat");
    if (urlCat === "keychain" || urlCat === "clicker") {
        currentCategoryFilter = urlCat;
        var catBtns = document.querySelectorAll(".loc-loai");
        for (var i = 0; i < catBtns.length; i++) {
            if (catBtns[i].getAttribute("data-cat") === urlCat) {
                catBtns[i].classList.add("active");
            } else {
                catBtns[i].classList.remove("active");
            }
        }
    }

    var urlQuery = params.get("q");
    if (urlQuery) {
        var pageInput = document.getElementById("o-tim-trang-sp");
        if (pageInput) pageInput.value = urlQuery;
    }

    renderCatalogGrid();
});
