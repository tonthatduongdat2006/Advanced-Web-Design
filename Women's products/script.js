
document.addEventListener("DOMContentLoaded", function () {
    const filterButtons = document.querySelectorAll(".filter");
    const products = document.querySelectorAll(".product-card");

    const viewAllButton = document.getElementById("view-all");
    const cartButtons = document.querySelectorAll(".cart-button");
    const cartCount = document.getElementById("cart-count");

    const cartPanel = document.getElementById("cart-panel");
    const cartToggle = document.getElementById("cart-toggle");
    const closeCart = document.getElementById("close-cart");
    const clearCart = document.getElementById("clear-cart");
    const cartItems = document.getElementById("cart-items");
    const cartTotal = document.getElementById("cart-total");

    let cart = [];

    // Lọc sản phẩm theo danh mục
    function filterProducts(category) {
        products.forEach(function (product) {
            if (
                category === "all" ||
                product.dataset.category === category
            ) {
                product.style.display = "";
            } else {
                product.style.display = "none";
            }
        });

        filterButtons.forEach(function (button) {
            button.classList.toggle(
                "active",
                button.dataset.filter === category
            );
        });
    }

    filterButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            filterProducts(button.dataset.filter);
        });
    });

    // Nút View All
    viewAllButton.addEventListener("click", function () {
        filterProducts("all");
    });

    // Thêm sản phẩm vào giỏ hàng
    cartButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            const name = button.dataset.name;
            const price = Number(button.dataset.price);

            cart.push({ name, price });

            updateCart();

            button.textContent = "ADDED!";
            setTimeout(function () {
                button.textContent = "ADD TO CART";
            }, 700);
        });
    });

    // Cập nhật giỏ hàng
    function updateCart() {
        cartItems.innerHTML = "";

        let total = 0;

        cart.forEach(function (item, index) {
            total += item.price;

            const li = document.createElement("li");
            li.textContent = item.name + " - €" +
                item.price.toFixed(2) + " ";

            const removeButton = document.createElement("button");
            removeButton.textContent = "Remove";

            removeButton.addEventListener("click", function () {
                cart.splice(index, 1);
                updateCart();
            });

            li.appendChild(removeButton);
            cartItems.appendChild(li);
        });

        cartCount.textContent = cart.length + " items in cart";
        cartTotal.textContent = "Total: €" + total.toFixed(2);
    }

    // Mở và đóng giỏ hàng
    cartToggle.addEventListener("click", function () {
        cartPanel.hidden = !cartPanel.hidden;
    });

    closeCart.addEventListener("click", function () {
        cartPanel.hidden = true;
    });

    // Xóa toàn bộ giỏ hàng
    clearCart.addEventListener("click", function () {
        cart = [];
        updateCart();
    });
});
