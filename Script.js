
let count = 0;
let total = 0;

function addToCart(price) {
    count++;
    total += price;

    document.getElementById("count").innerHTML = count;

    alert("Item added to cart!");
}

function showCart() {
    alert(
        "Total Items: " + count +
        "\nTotal Amount: ₹" + total
    );
}
