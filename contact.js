
/* =========================================
   BUSAN REBORN - CONTACT JAVASCRIPT

   Feature: Contact Form Validation
========================================= */


// Step 1: Select the contact form

const contactForm = document.getElementById("contactForm");


// Step 2: Select the confirmation message area

const formMessage = document.getElementById("formMessage");


// Step 3: Run JavaScript when the form is submitted

contactForm.addEventListener("submit", function(event) {

    // Prevent the page from refreshing
    event.preventDefault();


    // Step 4: Get the information entered by the visitor

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const packageType = document.getElementById("package").value;

    const message = document.getElementById("message").value.trim();


    // Step 5: Check if any field is empty

    if (name === "" ||
        email === "" ||
        packageType === "" ||
        message === "") {

        formMessage.textContent =
            "Please fill in all the required fields.";

        formMessage.style.color = "red";

        return;
    }


    // Step 6: Check the email format

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        formMessage.textContent =
            "Please enter a valid email address.";

        formMessage.style.color = "red";

        return;
    }


    // Step 7: Display a success message

    formMessage.textContent =
        "Thank you, " + name +
        "! Your enquiry form is complete. " +
        "We will respond soon. Have a nice time^^.";

    formMessage.style.color = "green";


    // Step 8: Clear the form after successful validation

    contactForm.reset();

});
