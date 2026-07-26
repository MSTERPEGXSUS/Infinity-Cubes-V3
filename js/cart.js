import { db } from "./firebase.js";

import {
    doc,
    getDoc
} from "https://www.gstatic.com/firebasejs/12.1.0/firebase-firestore.js";

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function saveCart() {

    localStorage.setItem("cart", JSON.stringify(cart));

    updateCart();

}

window.addToCart = function(id, type, colour){

const existing = cart.find(item => item.id === id && item.colour === colour);

    if(existing){

        existing.quantity++;

    }else{
cart.push({

    id:id,

    colour:colour,

    quantity:1

});
        });

    }

    saveCart();

};

window.openCart = ()=>{

    document.getElementById("cartDrawer").classList.add("open");

};

window.closeCart = ()=>{

    document.getElementById("cartDrawer").classList.remove("open");

};

window.increaseQty=function(id){

    const item=cart.find(x=>x.id===id);

    item.quantity++;

    saveCart();

};

window.decreaseQty=function(id){

    const item=cart.find(x=>x.id===id);

    item.quantity--;

    if(item.quantity<=0){

        cart=cart.filter(x=>x.id!==id);

    }

    saveCart();

};

async function updateCart(){

    const items=document.getElementById("cartItems");

    const count=document.getElementById("cartCount");

    const total=document.getElementById("cartTotal");

    if(!items)return;

    items.innerHTML="";

    let totalPrice=0;

    count.textContent=cart.reduce((a,b)=>a+b.quantity,0);

    for(const item of cart){

        const snap=await getDoc(doc(db,"products",item.id));

        if(!snap.exists()) continue;

        const product=snap.data();

        const price=product.type==="custom"
            ? product.pricePerHalfHour
            : product.price;

        totalPrice+=price*item.quantity;

        items.innerHTML+=`

        <div class="cart-item">

            <img
            src="${product.image}"
            style="
            width:80px;
            height:80px;
            border-radius:12px;
            object-fit:cover;
            ">

<h3>${product.name}</h3>

${item.colour ? `<p>Colour: ${item.colour}</p>` : ""}

<p>£${price.toFixed(2)}</p>
            <div class="qty-buttons">

                <button onclick="decreaseQty('${item.id}')">−</button>

                <span>${item.quantity}</span>

                <button onclick="increaseQty('${item.id}')">+</button>

            </div>

        </div>

        `;

    }

    total.textContent=totalPrice.toFixed(2);

}

updateCart();