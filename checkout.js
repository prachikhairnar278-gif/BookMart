document.addEventListener("DOMContentLoaded", function () {


    let cart = JSON.parse(localStorage.getItem("cart")) || [];


    const checkoutItems =
        document.getElementById("checkoutItems");


    const subtotalElement =
        document.getElementById("subtotal");


    const discountElement =
        document.getElementById("discount");


    const totalElement =
        document.getElementById("total");


    let subtotal = 0;


    if (cart.length === 0) {

        alert("Your cart is empty!");

        window.location.href = "new.html";

        return;

    }


    cart.forEach(function (book) {


        const price =
            Number(String(book.price).replace(/[₹$,]/g, ""));


        const quantity =
            book.qty || 1;


        subtotal += price * quantity;


        checkoutItems.innerHTML += `

            <div class="checkout-item">

                <img
                    src="${book.image}"
                    alt="${book.name}">

                <div>

                    <h3>${book.name}</h3>

                    <p>
                        ₹${price.toFixed(2)}
                        × ${quantity}
                    </p>

                </div>

            </div>

        `;

    });


    const discount = subtotal * 0.10;


    const total = subtotal - discount;


    subtotalElement.textContent =
        "₹" + subtotal.toFixed(2);


    discountElement.textContent =
        "-₹" + discount.toFixed(2);


    totalElement.textContent =
        "₹" + total.toFixed(2);


    // PLACE ORDER

    const form =
        document.getElementById("checkoutForm");


    form.addEventListener("submit", function (event) {

        event.preventDefault();


        const order = {

            name: document.getElementById("name").value,

            email: document.getElementById("email").value,

            phone: document.getElementById("phone").value,

            address: document.getElementById("address").value,

            city: document.getElementById("city").value,

            pincode: document.getElementById("pincode").value,

            payment:
                document.querySelector(
                    'input[name="payment"]:checked'
                ).value,

            items: cart,

            total: total.toFixed(2)

        };


        // SAVE ORDER IN LOCAL STORAGE

        localStorage.setItem(

            "lastOrder",

            JSON.stringify(order)

        );


        // ==========================================
        // GOOGLE SHEET CONNECTION
        // ==========================================

        const GOOGLE_SCRIPT_URL =
    "https://script.google.com/macros/s/AKfycbzhKL4OaS4D9qZgIyQSVgEYzinzsWTABgSNinX6SG-maEsUKxM9xJFehzshchJ3dAt3/exec"

        // SEND ORDER TO GOOGLE SHEET

        fetch(GOOGLE_SCRIPT_URL, {

            method: "POST",

            mode: "no-cors",

            headers: {

                "Content-Type":
                    "text/plain;charset=utf-8"

            },

            body: JSON.stringify(order)

        })

        .then(function () {


            // CART CLEAR AFTER ORDER

            localStorage.removeItem("cart");


            alert(
                "🎉 Order Placed Successfully!"
            );


            // GO TO CONFIRMATION PAGE

            window.location.href =
                "confirmation.html";


        })

        .catch(function (error) {


            console.error(
                "Google Sheet Error:",
                error
            );


            alert(
                "Order place karte waqt problem aayi. Please try again."
            );


        });

    });

});