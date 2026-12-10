/* =========================================================
   Інтерактивна логіка сайту «Фоліант»
   Кошик (localStorage), пошук по каталогу та обробка форми
   ========================================================= */

(function () {
    "use strict";

    var CART_KEY = "foliant_cart_count";

    function getCartCount() {
        var raw = localStorage.getItem(CART_KEY);
        var parsed = parseInt(raw, 10);
        return Number.isNaN(parsed) || parsed < 0 ? 0 : parsed;
    }

    function setCartCount(value) {
        localStorage.setItem(CART_KEY, String(value));
        updateCartBadges(value);
    }

    function updateCartBadges(count) {
        var badges = document.querySelectorAll("[data-cart-count]");
        badges.forEach(function (badge) {
            badge.textContent = String(count);
            if (count > 0) {
                badge.classList.remove("d-none");
            } else {
                badge.classList.add("d-none");
            }
        });

        var links = document.querySelectorAll("[data-cart-link]");
        links.forEach(function (link) {
            link.setAttribute("aria-label", "Кошик, товарів у кошику: " + count);
        });
    }

    function initBuyButtons() {
        var buttons = document.querySelectorAll("[data-buy-btn]");
        buttons.forEach(function (button) {
            button.addEventListener("click", function () {
                var next = getCartCount() + 1;
                setCartCount(next);

                var originalText = button.textContent;
                button.textContent = "Додано ✓";
                button.disabled = true;
                setTimeout(function () {
                    button.textContent = originalText;
                    button.disabled = false;
                }, 750);
            });
        });
    }

    function initCatalogSearch() {
        var searchInput = document.getElementById("book-search");
        var counterEl = document.getElementById("found-count");
        var emptyEl = document.getElementById("catalog-empty");
        var items = document.querySelectorAll("[data-book-item]");

        if (!searchInput || items.length === 0) {
            return;
        }

        searchInput.addEventListener("input", function () {
            var query = searchInput.value.trim().toLowerCase();
            var visibleCount = 0;

            items.forEach(function (item) {
                var title = (item.getAttribute("data-title") || "").toLowerCase();
                var author = (item.getAttribute("data-author") || "").toLowerCase();
                var matches = query === "" || title.indexOf(query) !== -1 || author.indexOf(query) !== -1;

                if (matches) {
                    item.classList.remove("d-none");
                    visibleCount += 1;
                } else {
                    item.classList.add("d-none");
                }
            });

            if (counterEl) {
                counterEl.textContent = String(visibleCount);
            }
            if (emptyEl) {
                if (visibleCount === 0) {
                    emptyEl.classList.remove("d-none");
                } else {
                    emptyEl.classList.add("d-none");
                }
            }
        });
    }

    function initOrderForms() {
        var forms = document.querySelectorAll("[data-order-form]");
        forms.forEach(function (form) {
            form.addEventListener("submit", function (event) {
                event.preventDefault();
                var statusBox = form.querySelector("[data-form-status]");
                setCartCount(0);
                form.reset();

                if (statusBox) {
                    statusBox.classList.remove("d-none");
                    setTimeout(function () {
                        statusBox.classList.add("d-none");
                    }, 5000);
                }
            });
        });
    }

    document.addEventListener("DOMContentLoaded", function () {
        updateCartBadges(getCartCount());
        initBuyButtons();
        initCatalogSearch();
        initOrderForms();
    });
})();
