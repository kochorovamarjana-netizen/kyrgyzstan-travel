
document.addEventListener("DOMContentLoaded", function () {

    const bookingForm = document.getElementById("bookingForm");
    const tourSelect = document.getElementById("tour");
    const peopleInput = document.getElementById("people");
    const totalPrice = document.getElementById("totalPrice");
    const bookingMessage = document.getElementById("bookingMessage");

    // WhatsApp номериңизди ушул жерге жазыңыз
    const whatsappNumber = "996707054338";

    // Жалпы бааны эсептөө
    function calculatePrice() {
        const tourPrice = Number(tourSelect.value);
        const people = Number(peopleInput.value);
        const total = tourPrice * people;

        totalPrice.textContent =
            total.toLocaleString("ru-RU") + " сом";
    }

    tourSelect.addEventListener("change", calculatePrice);
    peopleInput.addEventListener("input", calculatePrice);

    calculatePrice();

    // Брондоо жана WhatsApp
    bookingForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const fullname =
            document.getElementById("fullname").value.trim();

        const phone =
            document.getElementById("phone").value.trim();

        const date =
            document.getElementById("date").value;

        const people = Number(peopleInput.value);

        if (!fullname || !phone || !tourSelect.value || !date) {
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

        const total = Number(tourSelect.value) * people;

        const message =
            "ЖАҢЫ БРОНДОО — KYRGYZTOUR\n\n" +
            "Аты-жөнү: " + fullname + "\n" +
            "Телефон: " + phone + "\n" +
            "Тур: " + tourName + "\n" +
            "Адамдардын саны: " + people + "\n" +
            "Саякат күнү: " + date + "\n" +
            "Жалпы баасы: " +
            total.toLocaleString("ru-RU") + " сом";

        const whatsappURL =
            "https://wa.me/" + whatsappNumber +
            "?text=" + encodeURIComponent(message);

        window.open(whatsappURL, "_blank");

        bookingMessage.style.color = "green";
        bookingMessage.textContent =
            "WhatsApp ачылды. Брондоону жөнөтүү үчүн билдирүүнү басыңыз.";

    });

});
