// =====================================
// STORY MART
// cart.js
// =====================================

document.addEventListener("DOMContentLoaded", () => {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const cartItems = document.getElementById("cartItems");
    const items = document.getElementById("items");
    const subtotal = document.getElementById("subtotal");
    const discount = document.getElementById("discount");
    const total = document.getElementById("total");

    displayCart();


    // =====================================
    // DISPLAY CART
    // =====================================

    function displayCart() {

        cart = cart.map(item => ({
            ...item,
            qty: item.qty || 1,
            price: Number(
                String(item.price)
                    .replace("$", "")
                    .replace("₹", "")
                    .trim()
            )
        }));

        cartItems.innerHTML = "";

        let sub = 0;
        let totalQty = 0;


        // EMPTY CART
        if (cart.length === 0) {

            cartItems.innerHTML = `
                <div class="empty">
                    <h2>🛒 Your Cart is Empty</h2>
                    <p>Add your favourite books to continue shopping.</p>
                </div>
            `;

            updateSummary(0, 0);
            return;
        }


        // CART ITEMS
        cart.forEach((book, index) => {

            sub += book.price * book.qty;
            totalQty += book.qty;

            cartItems.innerHTML += `

                <div class="cart-card">

                    <img src="${book.image}" alt="${book.name}">

                    <div class="details">

                        <h3>${book.name}</h3>

                        <div class="rating">
                            ⭐⭐⭐⭐⭐ (4.8)
                        </div>

                        <div class="price">
                            ₹${book.price.toFixed(2)}
                        </div>

                        <div class="qty">

                            <button
                                type="button"
                                class="minus"
                                data-index="${index}">
                                −
                            </button>

                            <span>${book.qty}</span>

                            <button
                                type="button"
                                class="plus"
                                data-index="${index}">
                                +
                            </button>

                        </div>


                        <div class="actions">

                            <!-- SAVE -->
                            <button
                                type="button"
                                class="save"
                                data-index="${index}">
                                ❤️ Save
                            </button>


                            <!-- REMOVE -->
                            <button
                                type="button"
                                class="remove"
                                data-index="${index}">
                                🗑 Remove
                            </button>

                        </div>

                    </div>

                </div>

            `;
        });


        updateSummary(sub, totalQty);

        addEvents();
    }


    // =====================================
    // SUMMARY
    // =====================================

    function updateSummary(sub, qty) {

        const dis = sub * 0.10;
        const finalTotal = sub - dis;

        items.textContent = qty;

        subtotal.textContent =
            "₹" + sub.toFixed(2);

        discount.textContent =
            "-₹" + dis.toFixed(2);

        total.textContent =
            "₹" + finalTotal.toFixed(2);
    }


    // =====================================
    // EVENTS
    // =====================================

    function addEvents() {


        // PLUS
        document.querySelectorAll(".plus").forEach(btn => {

            btn.addEventListener("click", function (event) {

                event.preventDefault();

                const i = Number(this.dataset.index);

                if (cart[i]) {
                    cart[i].qty++;
                    saveCart();
                }

            });

        });


        // MINUS
        document.querySelectorAll(".minus").forEach(btn => {

            btn.addEventListener("click", function (event) {

                event.preventDefault();

                const i = Number(this.dataset.index);

                if (cart[i] && cart[i].qty > 1) {

                    cart[i].qty--;

                    saveCart();
                }

            });

        });


        // =====================================
        // REMOVE
        // =====================================

        document.querySelectorAll(".remove").forEach(btn => {

            btn.addEventListener("click", function (event) {

                event.preventDefault();
                event.stopPropagation();

                const i = Number(this.dataset.index);

                if (cart[i]) {

                    if (confirm("Remove this book from cart?")) {

                        cart.splice(i, 1);

                        saveCart();

                    }

                }

            });

        });


        // =====================================
        // SAVE TO WISHLIST
        // =====================================

        document.querySelectorAll(".save").forEach(btn => {

            btn.addEventListener("click", function (event) {

                event.preventDefault();
                event.stopPropagation();

                const i = Number(this.dataset.index);

                if (!cart[i]) return;


                let wishlist =
                    JSON.parse(
                        localStorage.getItem("wishlist")
                    ) || [];


                const alreadySaved =
                    wishlist.some(
                        book =>
                            book.name === cart[i].name
                    );


                if (!alreadySaved) {

                    wishlist.push(cart[i]);

                    localStorage.setItem(
                        "wishlist",
                        JSON.stringify(wishlist)
                    );

                    alert(
                        cart[i].name +
                        " added to Wishlist ❤️"
                    );

                } else {

                    alert(
                        "This book is already in Wishlist ❤️"
                    );

                }

            });

        });

    }


    // =====================================
    // SAVE CART
    // =====================================

    function saveCart() {

        localStorage.setItem(
            "cart",
            JSON.stringify(cart)
        );

        displayCart();
    }


    // =====================================
    // CHECKOUT
    // =====================================

    const checkout =
        document.querySelector(".checkout");


    if (checkout) {

        checkout.addEventListener("click", function (event) {

            event.preventDefault();

            if (cart.length === 0) {

                alert("Your cart is empty!");

                return;
            }


            window.location.href =
                "checkout.html";

        });

    }

});