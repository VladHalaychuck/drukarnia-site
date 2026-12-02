
console.log("SCRIPT.JS ЗАВАНТАЖЕНО!");

document.addEventListener("DOMContentLoaded", function () {

    // ========================================
    // ПОШУК, КАТЕГОРІЇ ТА СОРТУВАННЯ
    // ========================================

    const catalogSearch = document.getElementById("catalogSearch");
    const categoryFilter = document.getElementById("categoryFilter");
    const catalogSort = document.getElementById("catalogSort");
    const catalogGrid = document.getElementById("catalogGrid");
    const catalogEmpty = document.getElementById("catalogEmpty");

    if (catalogSearch && categoryFilter && catalogSort && catalogGrid && catalogEmpty) {

        const products = Array.from(
            catalogGrid.querySelectorAll(".product-card")
        );

        // Запам'ятовуємо початковий порядок карток
        products.forEach(function (product, index) {
            product.dataset.originalIndex = index;
        });

        function filterCatalog() {
            const searchText = catalogSearch.value.toLowerCase().trim();
            const selectedCategory = categoryFilter.value;
            const sortOrder = catalogSort.value;

            // Сортування
            const sortedProducts = [...products];

            sortedProducts.sort(function (a, b) {
                if (sortOrder === "asc") {
                    return a.querySelector("h3").textContent.localeCompare(
                        b.querySelector("h3").textContent,
                        "uk"
                    );
                }

                if (sortOrder === "desc") {
                    return b.querySelector("h3").textContent.localeCompare(
                        a.querySelector("h3").textContent,
                        "uk"
                    );
                }

                return Number(a.dataset.originalIndex) -
                    Number(b.dataset.originalIndex);
            });

            // Оновлюємо порядок карток на сторінці
            sortedProducts.forEach(function (product) {
                catalogGrid.appendChild(product);
            });

            // Пошук і фільтрація
            let visibleCount = 0;

            sortedProducts.forEach(function (product) {
                const title = product.querySelector("h3").textContent.toLowerCase();
                const description = product.querySelector("p").textContent.toLowerCase();
                const category = product.dataset.category;

                const matchesSearch =
                    title.includes(searchText) ||
                    description.includes(searchText);

                const matchesCategory =
                    selectedCategory === "all" ||
                    category === selectedCategory;

                if (matchesSearch && matchesCategory) {
                    product.hidden = false;
                    visibleCount++;
                } else {
                    product.hidden = true;
                }
            });

            catalogEmpty.hidden = visibleCount > 0;
        }

        catalogSearch.addEventListener("input", filterCatalog);
        categoryFilter.addEventListener("change", filterCatalog);
        catalogSort.addEventListener("change", filterCatalog);
    }


    // ========================================
    // КНОПКИ ЗАМОВЛЕННЯ
    // ========================================

    const productButtons = document.querySelectorAll(".product-order");
    const productSelect = document.getElementById("product");

    productButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            if (productSelect) {
                productSelect.value = button.dataset.product;
            }

           const orderSection = document.getElementById("order");

if (orderSection) {
    orderSection.scrollIntoView({
        behavior: "smooth"
    });
}
        });
    });


    // ========================================
    // ОБРОБКА ФОРМИ
    // ========================================

    const orderForm = document.getElementById("orderForm");
    const formStatus = document.getElementById("formStatus");

    const emailAddress = "your-email@example.com";

    if (orderForm && formStatus) {
        orderForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const name = document.getElementById("name").value.trim();
            const phone = document.getElementById("phone").value.trim();
            const product = document.getElementById("product").value;
            const message = document.getElementById("message").value.trim();

            if (!name || !phone || !product) {
                formStatus.textContent =
                    "Будь ласка, заповніть усі обов'язкові поля.";
                return;
            }

            const subject = "Нове замовлення з сайту PRINT STUDIO";

            const body =
                "Нове замовлення!\n\n" +
                "Ім'я: " + name + "\n" +
                "Контакти: " + phone + "\n" +
                "Продукція: " + product + "\n" +
                "Деталі: " + (message || "Не вказано");

            const mailtoLink =
                "mailto:" + emailAddress +
                "?subject=" + encodeURIComponent(subject) +
                "&body=" + encodeURIComponent(body);

            formStatus.textContent =
                "Відкриваємо поштову програму для надсилання заявки...";

            window.location.href = mailtoLink;
        });
    }


});
