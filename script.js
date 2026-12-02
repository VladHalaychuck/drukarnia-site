
// Отримуємо форму замовлення
const orderForm = document.getElementById("orderForm");
const formStatus = document.getElementById("formStatus");

// Адреса електронної пошти друкарні
// Заміни її на реальну адресу, коли вона буде відома
const emailAddress = "your-email@example.com";

// Обробка відправлення форми
orderForm.addEventListener("submit", function(event) {
    event.preventDefault();

    // Отримуємо дані з форми
    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const product = document.getElementById("product").value;
    const message = document.getElementById("message").value.trim();

    // Перевіряємо заповнення обов'язкових полів
    if (!name || !phone || !product) {
        formStatus.textContent = "Будь ласка, заповніть усі обов'язкові поля.";
        return;
    }

    // Формуємо текст листа
    const subject = "Нове замовлення з сайту PRINT STUDIO";

    const body =
        "Нове замовлення!\n\n" +
        "Ім'я: " + name + "\n" +
        "Контакти: " + phone + "\n" +
        "Продукція: " + product + "\n" +
        "Деталі: " + (message || "Не вказано");

    // Створюємо посилання для відкриття поштової програми
    const mailtoLink =
        "mailto:" + emailAddress +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);

    // Відкриваємо поштову програму з підготовленим листом
    window.location.href = mailtoLink;

    formStatus.textContent =
        "Підготовлено лист із даними замовлення. Завершіть його відправлення у поштовій програмі.";
});
