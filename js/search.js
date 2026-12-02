"use strict";

const searchInput = document.getElementById("search-input");

function searchProducts(products) {

    const searchText = searchInput.value.toLowerCase().trim();

    if (searchText === "") {
    return products;
    }

    searchInput.addEventListener("input", () => {
    searchProducts(products);
    });

}