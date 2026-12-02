
// ========================================
// ПОШУК І ФІЛЬТРАЦІЯ КАТАЛОГУ
// ========================================

const catalogSearch = document.getElementById("catalogSearch");
const categoryFilter = document.getElementById("categoryFilter");
const catalogGrid = document.getElementById("catalogGrid");
const catalogEmpty = document.getElementById("catalogEmpty");

function filterCatalog() {
    const searchText = catalogSearch.value.toLowerCase().trim();
    const selectedCategory = categoryFilter.value;

    const products = catalogGrid.querySelectorAll(".product-card");

    let visibleCount = 0;

    products.forEach(function(product) {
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

    catalogEmpty.hidden = visibleCount !== 0;
}

catalogSearch.addEventListener("input", filterCatalog);
categoryFilter.addEventListener("change", filterCatalog);


// ========================================
// КНОПКИ ЗАМОВЛЕННЯ З КАТАЛОГУ
// ========================================

const productButtons = document.querySelectorAll(".product-order");
const productSelect = document.getElementById("product");

productButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        const selectedProduct = button.dataset.product;

        productSelect.value = selectedProduct;

        document.getElementById("order").scrollIntoView({
            behavior: "smooth"
        });
    });
});


// ========================================
// ОБРОБКА ФОРМИ ЗАМОВЛЕННЯ
// ========================================

const orderForm = document.getElementById("orderForm");
const formStatus = document.getElementById("formStatus");

// Замініть адресу на реальну електронну пошту друкарні
const emailAddress = "your-email@example.com";

orderForm.addEventListener("submit", function(event) {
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
