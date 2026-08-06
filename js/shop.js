import { db } from "./firebase.js";

import {
    collection,
    getDocs
} from "https://www.gstatic.com/firebasejs/12.1.0/firebase-firestore.js";

const productsContainer = document.getElementById("products");

async function loadProducts() {

    if (!productsContainer) return;

    productsContainer.innerHTML = "";

    const snapshot = await getDocs(collection(db, "products"));

    snapshot.forEach((doc) => {

        const product = doc.data();

        let priceText = "";

        if (product.type === "custom") {
            priceText = "£" + product.pricePerHalfHour.toFixed(2) + " / 30 mins";
        } else {
            priceText = "£" + product.price.toFixed(2);
        }

const colours = product.type === "custom"
    ? ""
    : `
    <label>Colour</label>

    <select id="colour-${doc.id}" class="colour-select">

        ${product.colours.map(colour => `
            <option value="${colour}">
                ${colour === "Green" ? "🟢" :
                  colour === "Red" ? "🔴" :
                  colour === "Purple" ? "🟣" :
                  colour === "Pink" ? "🩷" :
                  colour === "Turquoise" ? "🩵" :
                  colour === "Black" ? "⚫" : ""}
                ${colour}${colour === "Black" ? " (Limited)" : ""}
            </option>
        `).join("")}

    </select>
    `;

        productsContainer.innerHTML += `

            <div class="product">

                <img src="${product.image}" alt="${product.name}">

                <h3>${product.name}</h3>

                <p>${priceText}</p>

                <p>${product.description}</p>

                ${colours}

                <button onclick="addToCart(
                    '${doc.id}',
                    document.getElementById('colour-${doc.id}')?.value || ''
                )">
                    Add to Cart
                </button>

            </div>

        `;

    });

}

window.addEventListener("DOMContentLoaded", loadProducts);