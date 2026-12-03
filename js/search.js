"use strict";

const searchInput = document.getElementById("search-input");
const searchContainer = document.querySelector(".search-container");
const searchButton = document.getElementById("search-button");
const searchResults = document.querySelector("#search-results");
console.log(products); 

function searchProducts(products) {

    const searchText = searchInput.value.toLowerCase().trim();

    if (searchText === "") {
        return products;
    }

    return products.filter((product) =>
        product.name.toLowerCase().includes(searchText)
    );
}

function updateProducts() {
    const filteredProducts = searchProducts(products);
    displayProducts(filteredProducts);

    if (searchInput.value.trim() !== "") {
        searchResults.classList.add("active");
    } else {
        searchResults.classList.remove("active");
    }
}

searchInput.addEventListener("input", updateProducts);

searchButton.addEventListener("click", function() {
    searchContainer.classList.toggle("active");
});

function displayProducts(productsToDisplay) {
    searchResults.innerHTML = '';

    if (productsToDisplay.length === 0) {
        searchResults.innerHTML = '<p class="no-products">Ingen produkter fundet.</p>';
        return;
    }

    // Vis produkter
    productsToDisplay.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'search-product';

        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="search-product-image">
            <div class="search-product-info">
                <h3 class="search-product-title">${product.name}</h3>
                <p class="search-product-price">${product.price.toLocaleString('da-DK')} DKK</p>
            </div>
        `;

        searchResults.appendChild(productCard);
    });
}

