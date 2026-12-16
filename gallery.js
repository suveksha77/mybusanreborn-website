
/* =========================================
   BUSAN REBORN - GALLERY JAVASCRIPT

   Feature: Click to Enlarge Gallery Images
========================================= */


// Step 1: Select all gallery photographs
// Exclude the website logo

const galleryImages = document.querySelectorAll(
    ".gallery-page img:not(.brand-logo), .contact-page .busan-postcard"
);

// Step 2: Create the lightbox container

const lightbox = document.createElement("div");

lightbox.className = "br-lightbox";

lightbox.hidden = true;


// Step 3: Create the close button

const closeButton = document.createElement("button");

closeButton.className = "br-lightbox-close";

closeButton.textContent = "×";

closeButton.setAttribute("aria-label", "Close image");

closeButton.type = "button";


// Step 4: Create the enlarged image

const largeImage = document.createElement("img");

largeImage.className = "br-lightbox-image";


// Step 5: Add elements inside the lightbox

lightbox.appendChild(closeButton);

lightbox.appendChild(largeImage);


// Step 6: Add the lightbox to the webpage

document.body.appendChild(lightbox);


// Step 7: Open an image when clicked

galleryImages.forEach(function(image) {

    image.addEventListener("click", function(event) {

        // Prevent the browser from opening an image link
        event.preventDefault();

        // Show the selected photograph
        largeImage.src = image.src;

        largeImage.alt = image.alt;

        // Display the lightbox
        lightbox.hidden = false;

    });

});


// Step 8: Function to close the lightbox

function closeLightbox() {

    lightbox.hidden = true;

    largeImage.removeAttribute("src");

}


// Step 9: Close when clicking the X button

closeButton.addEventListener("click", function() {

    closeLightbox();

});


// Step 10: Close when clicking outside the image

lightbox.addEventListener("click", function(event) {

    if (event.target === lightbox) {

        closeLightbox();

    }

});


// Step 11: Close when pressing the Escape key

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape" && !lightbox.hidden) {

        closeLightbox();

    }

});
