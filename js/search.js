"use strict";

const searchInput = document.getElementById("search-input");
console.log(searchInput);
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
    console.log("Søgningen bliver aktiveret");

    const filteredProducts = searchProducts(products);

    console.log("Fundne produkter:", filteredProducts);

    displayProducts(filteredProducts);

    searchResults.classList.add("active");
}

searchInput.addEventListener("input", function() {
    console.log("Der bliver skrevet i søgefeltet");
    updateProducts();
});

searchButton.addEventListener("click", function() {
    searchContainer.classList.toggle("active");
    toggleSearchPanel();
    
});

function displayProducts(productsToDisplay) {
    searchResults.innerHTML = '';

    if (productsToDisplay.length === 0) {
        searchResults.innerHTML = '<p class="no-products">Product not found.</p>';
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

function toggleSearchPanel() {

    if (searchResults.classList.contains("active")) {
        searchResults.classList.remove("active");
    } else {
        searchResults.classList.add("active");
    }

}

