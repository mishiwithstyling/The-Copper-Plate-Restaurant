
/* =====================================
   SELECT HTML ELEMENTS
===================================== */

// Menu elements
const menuBtn = document.querySelector(".menu-btn");
const navBar = document.querySelector(".nav-container");
const navMenu = document.querySelectorAll(".nav-container a");

// Menu filter elements
const menuCard = document.querySelectorAll(".menu-card");
const filterBtn = document.querySelectorAll(".filter-btn");

// Booking form
const bookingForm = document.querySelector("#booking-form");

// Booking form fields
const nameInput = document.getElementById("name");
const phoneInput = document.getElementById("phone");
const dateInput = document.getElementById("booking-date");
const guestInput = document.getElementById("guest-num");
const messageInput = document.getElementById("message");

// Error message elements
const nameError = document.getElementById("name-error");
const phoneError = document.getElementById("phone-error");
const dateError = document.getElementById("date-error");
const guestError = document.getElementById("guest-error");

// Success message element
const successMessage = document.getElementById("booking-success");


/* =====================================
   MENU OPEN AND CLOSE
===================================== */

if (menuBtn && navBar) {

    // Open and close menu
    menuBtn.addEventListener("click", function() {

        navBar.classList.toggle("active");

        const isOpen = navBar.classList.contains("active");

        menuBtn.setAttribute("aria-expanded", isOpen);

        menuBtn.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );
    });


    // Close menu when a navigation link is clicked
    navMenu.forEach(function(link) {

        link.addEventListener("click", function() {

            navBar.classList.remove("active");

            menuBtn.setAttribute("aria-expanded", "false");
            menuBtn.setAttribute("aria-label", "Open navigation menu");
        });
    });


    // Close menu with Escape key
    document.addEventListener("keydown", function(event) {

        if (event.key === "Escape" && navBar.classList.contains("active")) {

            navBar.classList.remove("active");

            menuBtn.setAttribute("aria-expanded", "false");
            menuBtn.setAttribute("aria-label", "Open navigation menu");

            menuBtn.focus();
        }
    });

}


/* =====================================
   MENU FILTERS
===================================== */

filterBtn.forEach(function(button) {

    button.addEventListener("click", function() {

        // Get selected category
        const selectedCategory = button.dataset.category;


        // Update active filter button
        filterBtn.forEach(function(btn) {

            btn.classList.remove("active");
            btn.setAttribute("aria-pressed", "false");
        });

        button.classList.add("active");
        button.setAttribute("aria-pressed", "true");


        // Show or hide menu cards
        menuCard.forEach(function(card) {

            const cardCategory = card.dataset.category;

            if (
                selectedCategory === "all" ||
                cardCategory === selectedCategory
            ) {

                card.classList.remove("hide");

            } else {

                card.classList.add("hide");
            }
        });

    });

});


/* =====================================
   BOOKING FORM VALIDATION
===================================== */

if (bookingForm) {


    // Set today's date as minimum booking date
    function setMinimumDate() {

        const today = new Date();

        const todayDate =
            `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

        dateInput.min = todayDate;

        return todayDate;
    }

    // Set minimum date when page loads
    setMinimumDate();


    // Show or clear field error
    function setFieldError(input, errorElement, message) {

        errorElement.textContent = message;

        if (message !== "") {

            input.classList.add("input-error");
            input.setAttribute("aria-invalid", "true");

        } else {

            input.classList.remove("input-error");
            input.removeAttribute("aria-invalid");
        }
    }


    // Validate all booking fields
    function validateForm() {

        let isValid = true;
        let firstInvalidField = null;


        // NAME VALIDATION
        const nameValue = nameInput.value.trim();

        const nameRegex = /^[A-Za-z]+(?:[ '-][A-Za-z]+)*$/;

        const letterCount = nameValue.replace(/[^A-Za-z]/g, "").length;

        if (nameValue === "") {

            setFieldError(
                nameInput,
                nameError,
                "Please enter your full name."
            );

        } else if (!nameRegex.test(nameValue) || letterCount < 3) {

            setFieldError(
                nameInput,
                nameError,
                "Name must contain at least 3 letters."
            );

        } else {

            setFieldError(nameInput, nameError, "");
        }


        // PHONE VALIDATION
        const phoneValue = phoneInput.value.trim();

        const cleanPhone = phoneValue.replace(/[\s-]/g, "");

        const phoneRegex = /^(03[0-9]{9}|\+923[0-9]{9})$/;

        if (phoneValue === "") {

            setFieldError(
                phoneInput,
                phoneError,
                "Please enter your phone number."
            );

        } else if (!phoneRegex.test(cleanPhone)) {

            setFieldError(
                phoneInput,
                phoneError,
                "Enter like 03001234567 or +923001234567."
            );

        } else {

            setFieldError(phoneInput, phoneError, "");
        }


        // DATE VALIDATION
        const dateValue = dateInput.value;

        if (dateValue === "") {

            setFieldError(
                dateInput,
                dateError,
                "Please select your booking date."
            );

        } else if (dateValue < setMinimumDate()) {

            setFieldError(
                dateInput,
                dateError,
                "Past dates are not allowed."
            );

        } else {

            setFieldError(dateInput, dateError, "");
        }


        // GUEST VALIDATION
        const guestValue = guestInput.value.trim();

        if (guestValue === "") {

            setFieldError(
                guestInput,
                guestError,
                "Please enter the number of guests."
            );

        } else if (!/^\d+$/.test(guestValue)) {

            setFieldError(
                guestInput,
                guestError,
                "Please enter a valid whole number."
            );

        } else if (
            Number(guestValue) < 1 ||
            Number(guestValue) > 12
        ) {

            setFieldError(
                guestInput,
                guestError,
                "Guests must be between 1 and 12."
            );

        } else {

            setFieldError(guestInput, guestError, "");
        }


        // Check all fields for errors
        const fields = [
            [nameInput, nameError],
            [phoneInput, phoneError],
            [dateInput, dateError],
            [guestInput, guestError]
        ];

        fields.forEach(function(field) {

            const input = field[0];
            const errorElement = field[1];

            if (errorElement.textContent !== "") {

                isValid = false;

                if (firstInvalidField === null) {
                    firstInvalidField = input;
                }
            }
        });


        // Focus the first invalid field
        if (!isValid && firstInvalidField) {
            firstInvalidField.focus();
        }

        return isValid;
    }


    // Booking fields for clearing errors
    const bookingFields = [
        [nameInput, nameError],
        [phoneInput, phoneError],
        [dateInput, dateError],
        [guestInput, guestError]
    ];


    // Clear field errors when user edits input
    bookingFields.forEach(function(field) {

        const input = field[0];
        const errorElement = field[1];

        input.addEventListener("input", function() {

            setFieldError(input, errorElement, "");

            successMessage.textContent = "";
            successMessage.classList.remove("success-box");
        });
    });


    // Clear success message when optional note changes
    if (messageInput) {

        messageInput.addEventListener("input", function() {

            successMessage.textContent = "";
            successMessage.classList.remove("success-box");
        });
    }


    // Create a safe booking summary line
    function addSummaryLine(label, value) {

        const paragraph = document.createElement("p");

        paragraph.textContent = `${label}: ${value}`;

        successMessage.appendChild(paragraph);
    }


    // Handle booking form submission
    bookingForm.addEventListener("submit", function(event) {

        event.preventDefault();

        successMessage.textContent = "";
        successMessage.classList.remove("success-box");


        // Submit only when all fields are valid
        if (validateForm()) {

            const nameValue = nameInput.value.trim();
            const phoneValue = phoneInput.value.trim();
            const dateValue = dateInput.value;
            const guestValue = guestInput.value;

            const messageValue = messageInput
                ? messageInput.value.trim()
                : "";


            // Create success heading
            const heading = document.createElement("h3");

            heading.textContent = "Booking Submitted Successfully!";

            successMessage.appendChild(heading);


            // Add booking details
            addSummaryLine("Name", nameValue);
            addSummaryLine("Phone", phoneValue);
            addSummaryLine("Date", dateValue);
            addSummaryLine("Guests", guestValue);

            addSummaryLine(
                "Special Request",
                messageValue || "No special requests"
            );


            // Display success message
            successMessage.classList.add("success-box");


            // Reset form after successful submission
            bookingForm.reset();

            // Restore minimum booking date
            setMinimumDate();
        }

    });

}
