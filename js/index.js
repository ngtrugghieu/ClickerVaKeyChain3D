function renderHomeSplitCatalogs() {
    var keychainGrid = document.getElementById("cho-moc-khoa");
    var clickerGrid = document.getElementById("cho-clicker");

    if (keychainGrid) {
        var kcHtml = "";
        for (var i = 0; i < PRODUCTS_DATA.length; i++) {
            if (PRODUCTS_DATA[i].category === "keychain") {
                kcHtml += buildTgpkCellHtml(PRODUCTS_DATA[i]);
            }
        }
        keychainGrid.innerHTML = kcHtml;
    }

    if (clickerGrid) {
        var ckHtml = "";
        for (var j = 0; j < PRODUCTS_DATA.length; j++) {
            if (PRODUCTS_DATA[j].category === "clicker") {
                ckHtml += buildTgpkCellHtml(PRODUCTS_DATA[j]);
            }
        }
        clickerGrid.innerHTML = ckHtml;
    }
}

var clickCounterTotal = 0;
var audioCtx = null;

function playMechanicalClickSound() {
    try {
        var AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextClass) return;
        if (!audioCtx) audioCtx = new AudioContextClass();
        if (audioCtx.state === "suspended") audioCtx.resume();
        var now = audioCtx.currentTime;
        var osc = audioCtx.createOscillator();
        var gain = audioCtx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(1450, now);
        osc.frequency.exponentialRampToValueAtTime(320, now + 0.035);
        gain.gain.setValueAtTime(0.22, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now);
        osc.stop(now + 0.045);
    } catch (e) {}
}

function pressVirtualKey(btnEl) {
    playMechanicalClickSound();
    clickCounterTotal += 1;
    var counterEl = document.getElementById("so-lan-bam");
    if (counterEl) counterEl.innerHTML = clickCounterTotal;
    if (btnEl) {
        btnEl.classList.add("bi-an");
        setTimeout(function () {
            btnEl.classList.remove("bi-an");
        }, 110);
    }
}

function initFeaturedCarouselInfo() {
    var carousel = document.getElementById("slide-anh");
    if (!carousel) return;

    function updateInfo(slideEl) {
        if (!slideEl) return;
        var titleEl = document.getElementById("ten-duoi-slide");
        var linkEl = document.getElementById("link-duoi-slide");
        var title = slideEl.getAttribute("data-title") || "";
        var link = slideEl.getAttribute("data-link") || "#";
        if (titleEl) titleEl.textContent = title;
        if (linkEl) linkEl.setAttribute("href", link);
    }

    carousel.addEventListener("slide.bs.carousel", function (e) {
        updateInfo(e.relatedTarget);
    });
}

document.addEventListener("DOMContentLoaded", function () {
    initFeaturedCarouselInfo();
    renderHomeSplitCatalogs();
});
