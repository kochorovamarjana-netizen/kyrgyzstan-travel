
document.addEventListener("DOMContentLoaded", function () {

    const bookingForm = document.getElementById("bookingForm");
    const tourSelect = document.getElementById("tour");
    const peopleInput = document.getElementById("people");
    const totalPrice = document.getElementById("totalPrice");
    const bookingMessage = document.getElementById("bookingMessage");

    // Жалпы бааны эсептөө
    function calculatePrice() {
        if (!tourSelect || !peopleInput || !totalPrice) return;

        const tourPrice = Number(tourSelect.value);
        const people = Number(peopleInput.value);

        const total = tourPrice * people;

        totalPrice.textContent =
            total.toLocaleString("ru-RU") + " сом";
    }

    if (tourSelect) {
        tourSelect.addEventListener("change", calculatePrice);
    }

    if (peopleInput) {
        peopleInput.addEventListener("input", calculatePrice);
    }

    calculatePrice();

    // Брондоо формасы
    if (bookingForm) {

        bookingForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const fullname =
                document.getElementById("fullname").value.trim();

            const phone =
                document.getElementById("phone").value.trim();

            const date =
                document.getElementById("date").value;

            const people = Number(peopleInput.value);

            if (
                !fullname ||
                !phone ||
                !tourSelect.value ||
                !date
            ) {
                bookingMessage.textContent =
                    "Бардык талааларды толтуруңуз!";
                bookingMessage.style.color = "red";
                return;
            }

            if (!Number.isInteger(people) || people < 1) {
                bookingMessage.textContent =
                    "Адамдардын санын туура киргизиңиз!";
                bookingMessage.style.color = "red";
                return;
            }

            const tourName =
                tourSelect.options[tourSelect.selectedIndex].text;

            const total =
                Number(tourSelect.value) * people;

            bookingMessage.style.color = "green";

            bookingMessage.innerHTML =
                "<strong>Брондоо өтүнүчүңүз даяр!</strong><br>" +
                "Аты-жөнү: " + fullname + "<br>" +
                "Телефон: " + phone + "<br>" +
                "Тур: " + tourName + "<br>" +
                "Адамдардын саны: " + people + "<br>" +
                "Саякат күнү: " + date + "<br>" +
                "Жалпы баасы: " +
                total.toLocaleString("ru-RU") + " сом";

            bookingForm.reset();
            calculatePrice();
        });
    }

});
