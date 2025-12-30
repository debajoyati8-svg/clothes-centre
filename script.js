const clothes = [
    {
        name: "Men Cotton Shirt",
        price: 1200,
        discount: 300,
        image: "images/shirt.jpg"
    },
    {
        name: "Denim Jeans",
        price: 2000,
        discount: 500,
        image: "images/jeans.jpg"
    },
    {
        name: "Silk Saree",
        price: 3500,
        discount: 700,
        image: "images/saree.jpg"
    }
];

const productList = document.getElementById("product-list");

clothes.forEach(item => {
    const finalPrice = item.price - item.discount;

    productList.innerHTML += `
        <div class="card">
            <img src="${item.image}" alt="${item.name}">
            <h3>${item.name}</h3>
            <p class="old-price">MRP: ₹${item.price}</p>
            <p class="discount">Discount: ₹${item.discount}</p>
            <p class="final-price">Now: ₹${finalPrice}</p>
        </div>
    `;
});
