"use strict";

// Hent HTML-elementer
const ledButtons = document.querySelectorAll(".led-color-button");
const ledProductImage = document.querySelector("#led-product-image");
const defaultLedImage = "img/led-section/before-led-product.png";

let activeLed = "";

// LED funktion
ledButtons.forEach(function(button) {
    button.addEventListener("click", function() {
    ledButtons.forEach(function(ledButton) 
    
    // Fjerner active-klassen fra alle knapper, så kun det valgte LED-lys er markeret.
    {
    ledButton.classList.remove("active");
    });

     // Undersøger hvilken LED-indstilling brugeren har valgt.
        if (button.textContent.includes("Sunset")) {

    // Tjekker om Sunset allerede er aktiv, så brugeren kan slå LED-lyset fra igen.
            if (activeLed === "Sunset") {
                activeLed = "";
                ledProductImage.src = defaultLedImage;
            } else {
                ledProductImage.src = "img/led-section/led-sunset-product.png";
                activeLed = "Sunset";
                button.classList.add("active");
            }
        } else if (button.textContent.includes("Chill")) {

             // Tjekker om Chill allerede er aktiv, så brugeren kan slå LED-lyset fra igen.
            if (activeLed === "Chill") {
                activeLed = "";
                ledProductImage.src = defaultLedImage;
            }else {
                ledProductImage.src = "img/led-section/led-chill-product.png";
                activeLed = "Chill";
                button.classList.add("active");
            }
        } else if (button.textContent.includes("Party")) {

             // Tjekker om Party allerede er aktiv, så brugeren kan slå LED-lyset fra igen.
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

