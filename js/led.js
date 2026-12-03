"use strict";

// Hent HTML-elementer
const ledButtons = document.querySelectorAll(".led-color-button");
const ledProductImage = document.querySelector("#led-product-image");
const defaultLedImage = "img/led-section/before-led-product.png";

let activeLed = "";

// LED funktion
ledButtons.forEach(function(button) {
    button.addEventListener("click", function() {
    ledButtons.forEach(function(ledButton) {
    ledButton.classList.remove("active");
});
        if (button.textContent.includes("Sunset")) {

            if (activeLed === "Sunset") {
                activeLed = "";
                ledProductImage.src = defaultLedImage;
            } else {
                ledProductImage.src = "img/led-section/led-sunset-product.png";
                activeLed = "Sunset";
                button.classList.add("active");
            }
        } else if (button.textContent.includes("Chill")) {

            if (activeLed === "Chill") {
                activeLed = "";
                ledProductImage.src = defaultLedImage;
            }else {
                ledProductImage.src = "img/led-section/led-chill-product.png";
                activeLed = "Chill";
                button.classList.add("active");
            }
        } else if (button.textContent.includes("Party")) {

            if (activeLed === "Party") {
                activeLed = "";
                ledProductImage.src = defaultLedImage;
            } else {
                ledProductImage.src = "img/led-section/led-party-product.png";
                activeLed = "Party";
                button.classList.add("active");
            }
        }
    });
});

