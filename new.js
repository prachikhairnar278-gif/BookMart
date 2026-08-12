// ===============================
// CART COUNT
// ===============================

function updateCartCount() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const cartCount = document.querySelector(".cart-count");

    if (cartCount) {
        cartCount.innerText = cart.length;
    }
}

updateCartCount();


// ===============================
// ADD TO CART
// ===============================

const addCartButtons = document.querySelectorAll(".add-cart");

addCartButtons.forEach(button => {

    button.addEventListener("click", function () {

        const card = this.closest(".card");

        const book = {
            name: card.querySelector("h3").innerText,

            price: Number(
                card.querySelector(".price").innerText.replace(/[^\d.]/g, "")
            ),

            category: card.querySelector(".category-tag").innerText,

            image: card.querySelector("img").src
        };

        let cart = JSON.parse(localStorage.getItem("cart")) || [];

        cart.push(book);

        localStorage.setItem("cart", JSON.stringify(cart));

        this.innerHTML = "Added ✓";
        this.disabled = true;

        updateCartCount();

        setTimeout(() => {
            window.location.href = "cart.html";
        }, 1000);

    });

});


// ===============================
// SEARCH + CATEGORY EXPLORE
// ===============================

const searchBtn = document.getElementById("searchBtn");
const searchBox = document.getElementById("searchBox");
const searchInput = document.getElementById("searchInput");
const closeSearch = document.getElementById("closeSearch");

const bookCards = Array.from(
    document.querySelectorAll(".product-container .card")
);

const categoryExploreButtons =
    document.querySelectorAll(".category-explore");

const shopSection = document.getElementById("shop");

const sectionTitle =
    document.querySelector("#shop .section-title");

let activeFormat = "all";


// ===============================
// RECOMMENDATION BAR
// ===============================

let recommendationBar =
    document.getElementById("recommendationBar");

if (!recommendationBar && sectionTitle) {

    recommendationBar = document.createElement("div");

    recommendationBar.id = "recommendationBar";

    recommendationBar.style.display = "none";
    recommendationBar.style.margin = "0 auto 25px";
    recommendationBar.style.textAlign = "center";
    recommendationBar.style.padding = "12px 18px";
    recommendationBar.style.borderRadius = "12px";
    recommendationBar.style.background = "#fff0f4";
    recommendationBar.style.color = "#f06292";
    recommendationBar.style.fontWeight = "600";

    recommendationBar.innerHTML = `
        <span id="recommendationText"></span>

        <button
            id="showAllBooks"
            type="button"
            style="
                margin-left:12px;
                background:#f48ca6;
                color:#fff;
                padding:8px 16px;
                border-radius:20px;
                font-weight:600;
                border:none;
                cursor:pointer;
            "
        >
            Show All Books
        </button>
    `;

    sectionTitle.insertAdjacentElement(
        "afterend",
        recommendationBar
    );
}


const recommendationText =
    document.getElementById("recommendationText");

const showAllBooks =
    document.getElementById("showAllBooks");


// ===============================
// GET BOOK FORMAT
// ===============================

function getBookFormat(card) {

    return (
        card.dataset.format || ""
    ).toLowerCase();

}


// ===============================
// APPLY BOOK FILTER
// ===============================

function applyBookFilter() {

    const searchText =
        searchInput
            ? searchInput.value.toLowerCase().trim()
            : "";

    let found = false;


    bookCards.forEach(card => {

        const title =
            card.querySelector("h3")
                ?.textContent
                .toLowerCase() || "";

        const category =
            card.querySelector(".category-tag")
                ?.textContent
                .toLowerCase() || "";

        const format =
            getBookFormat(card);


        // FORMAT MATCH
        const matchesFormat =
            activeFormat === "all" ||
            format === activeFormat.toLowerCase();


        // SEARCH MATCH
        const matchesSearch =
            searchText === "" ||
            title.includes(searchText) ||
            category.includes(searchText) ||
            format.includes(searchText);


        const show =
            matchesFormat && matchesSearch;


        card.style.display =
            show ? "" : "none";


        if (show) {
            found = true;
        }

    });


    // ===============================
    // BOOK NOT FOUND
    // ===============================

    let notFound =
        document.getElementById("notFound");


    if (searchText !== "" && !found) {

        if (!notFound) {

            notFound =
                document.createElement("div");

            notFound.id = "notFound";

            notFound.innerHTML = `
                <h2>📚 Book Not Found</h2>
                <p>
                    Try searching another book name
                    or category.
                </p>
            `;

            document
                .querySelector(".product-container")
                .appendChild(notFound);
        }

        notFound.style.display = "block";

    }

    else if (notFound) {

        notFound.style.display = "none";

    }

}


// ===============================
// OPEN SEARCH
// ===============================

if (searchBtn && searchBox && searchInput) {

    searchBtn.addEventListener("click", function () {

        searchBox.classList.add("active");

        searchInput.focus();

    });

}


// ===============================
// CLOSE SEARCH
// ===============================

if (closeSearch) {

    closeSearch.addEventListener("click", function () {

        searchBox.classList.remove("active");

        searchInput.value = "";

        applyBookFilter();

    });

}


// ===============================
// LIVE SEARCH
// ===============================

if (searchInput) {

    searchInput.addEventListener(
        "keyup",
        applyBookFilter
    );

}


// ===============================
// CATEGORY EXPLORE
// ===============================

categoryExploreButtons.forEach(button => {

    button.addEventListener("click", function () {

        // Selected category
        activeFormat =
            this.dataset.filter || "all";


        // Remove previous active button
        categoryExploreButtons.forEach(btn => {

            btn.classList.remove("active");

        });


        // Active button
        this.classList.add("active");


        // Recommendation heading
        if (recommendationBar) {

            recommendationBar.style.display =
                "block";

            recommendationText.textContent =
                `📚 Recommended ${activeFormat} Books for You`;

        }


        // Clear search
        if (searchInput) {

            searchInput.value = "";

        }


        // Show only related books
        applyBookFilter();


        // Go to books section
        if (shopSection) {

            shopSection.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }

    });

});


// ===============================
// SHOW ALL BOOKS
// ===============================

if (showAllBooks) {

    showAllBooks.addEventListener(
        "click",
        function () {

            activeFormat = "all";


            if (searchInput) {

                searchInput.value = "";

            }


            categoryExploreButtons.forEach(btn => {

                btn.classList.remove("active");

            });


            if (recommendationBar) {

                recommendationBar.style.display =
                    "none";

            }


            applyBookFilter();

        }
    );

}
function updateWishlistCount() {

    const wishlist =
        JSON.parse(
            localStorage.getItem("wishlist")
        ) || [];

    const count =
        document.getElementById("wishlistCount");

    if (count) {
        count.textContent = wishlist.length;
    }
}


updateWishlistCount();