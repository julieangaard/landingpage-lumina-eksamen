"use strict";
// Henter HTML-elementer
const searchInput = document.getElementById("search-input");
const searchContainer = document.querySelector(".search-container");
const searchButton = document.getElementById("search-button");
const searchResults = document.querySelector("#search-results");

 // Søgefunktion: Filtrerer produkter ud fra brugerens søgning 
function searchProducts(products) {

    const searchText = searchInput.value.toLowerCase().trim();

    if (searchText === "") {
        return products;
    }

    return products.filter((product) =>
        product.name.toLowerCase().includes(searchText)
    );
}

// Opdaterer søgeresultaterne
function updateProducts() {
    const filteredProducts = searchProducts(products);
    displayProducts(filteredProducts);
    searchResults.classList.add("active");
}

// Event listeners: Reagerer på brugerens handlinger
searchInput.addEventListener("input", function() {
    updateProducts();
});

searchButton.addEventListener("click", function() {
    searchContainer.classList.toggle("active");
    toggleSearchPanel();
    
});

// Viser søgeresultater eller besked, hvis ingen produkter findes
function displayProducts(productsToDisplay) {
    searchResults.innerHTML = '';

    if (productsToDisplay.length === 0) {
        searchResults.innerHTML = '<p class="no-products">Product not found.</p>';
        return;
    }

     // Opretter og indsætter produktkort
    productsToDisplay.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'search-product';

        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="search-product-image">
            <div class="search-product-info">
                <h3 class="search-product-title">${product.name}</h3>
                <p class="search-product-price">${product.price.toLocaleString('da-DK')} kr.</p>
            </div>
        `;

        searchResults.appendChild(productCard);
    });
}

// Åbner og lukker søgeresultatpanelet
function toggleSearchPanel() {

    if (searchResults.classList.contains("active")) {
        searchResults.classList.remove("active");
    } else {
        searchResults.classList.add("active");
    }

}