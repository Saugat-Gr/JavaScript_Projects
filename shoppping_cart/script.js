"use strict";

//  Sample Products Array:
"use strict";

const products = [
  {
    name: "Classic White T-Shirt",
    price: 19.99,
    rating: 4.5,
    img: "https://picsum.photos/250/250?random=1",
  },
  {
    name: "Denim Jacket",
    price: 59.99,
    rating: 4.7,
    img: "https://picsum.photos/250/250?random=2",
  },
  {
    name: "Red Hoodie",
    price: 39.99,
    rating: 4.3,
    img: "https://picsum.photos/250/250?random=3",
  },
  {
    name: "Black Skinny Jeans",
    price: 49.99,
    rating: 4.6,
    img: "https://picsum.photos/250/250?random=4",
  },
  {
    name: "Summer Dress",
    price: 29.99,
    rating: 4.4,
    img: "https://picsum.photos/250/250?random=5",
  },
  {
    name: "Casual Sneakers",
    price: 69.99,
    rating: 4.8,
    img: "https://picsum.photos/250/250?random=6",
  },
];

const productsDiv = document.querySelector(".products");

products.map((p) =>
  productsDiv.insertAdjacentHTML(
    "afterbegin",
    `
    <div class="product">
     
      <img src="${p.img}" alt="Prouct Image" class="product-img"/>
     
      <div class ="product-desc">
        <p class="product-name">${p.name}</p>
        <h3 class="product-price">${p.price}</h3>
      </div>
      
    </div>
    `
  )
);
