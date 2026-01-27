//  Sample Products Array:
"use strict";

const products = [
  {
    id: 1,
    name: "Classic White T-Shirt",
    price: 19.99,
    rating: 4.5,
    img: "https://picsum.photos/250/250?random=1",
    description: "A timeless white tee that matches any outfit.",
  },
  {
    id: 2,
    name: "Denim Jacket",
    price: 59.99,
    rating: 4.7,
    img: "https://picsum.photos/250/250?random=2",
    description: "Stylish denim jacket perfect for layering.",
  },
  {
    id: 3,
    name: "Red Hoodie",
    price: 39.99,
    rating: 4.3,
    img: "https://picsum.photos/250/250?random=3",
    description: "Warm red hoodie for casual comfort.",
  },
  {
    id: 4,
    name: "Black Skinny Jeans",
    price: 49.99,
    rating: 4.6,
    img: "https://picsum.photos/250/250?random=4",
    description: "Slim-fit black jeans with stretch comfort.",
  },
  {
    id: 5,
    name: "Summer Dress",
    price: 29.99,
    rating: 4.4,
    img: "https://picsum.photos/250/250?random=5",
    description: "Lightweight dress perfect for summer outings.",
  },
  {
    id: 6,
    name: "Casual Sneakers",
    price: 69.99,
    rating: 4.8,
    img: "https://picsum.photos/250/250?random=6",
    description: "Everyday sneakers built for comfort and style.",
  },
  {
    id: 7,
    name: "Leather Belt",
    price: 24.99,
    rating: 4.2,
    img: "https://picsum.photos/250/250?random=7",
    description: "Durable brown leather belt with metal buckle.",
  },
  {
    id: 8,
    name: "Baseball Cap",
    price: 14.99,
    rating: 4.1,
    img: "https://picsum.photos/250/250?random=8",
    description: "Adjustable cap for sun protection and style.",
  },
  {
    id: 9,
    name: "Wool Scarf",
    price: 19.99,
    rating: 4.3,
    img: "https://picsum.photos/250/250?random=9",
    description: "Soft wool scarf to keep you warm in winter.",
  },
  {
    id: 10,
    name: "Leather Wallet",
    price: 34.99,
    rating: 4.6,
    img: "https://picsum.photos/250/250?random=10",
    description: "Compact leather wallet with multiple slots.",
  },
  {
    id: 11,
    name: "Graphic T-Shirt",
    price: 22.99,
    rating: 4.5,
    img: "https://picsum.photos/250/250?random=11",
    description: "Trendy graphic tee for casual wear.",
  },
  {
    id: 12,
    name: "Sports Shorts",
    price: 27.99,
    rating: 4.4,
    img: "https://picsum.photos/250/250?random=12",
    description: "Breathable shorts ideal for workouts or lounging.",
  },
  {
    id: 13,
    name: "Running Shoes",
    price: 79.99,
    rating: 4.7,
    img: "https://picsum.photos/250/250?random=13",
    description: "High-performance shoes designed for running.",
  },
  {
    id: 14,
    name: "Formal Shirt",
    price: 45.99,
    rating: 4.3,
    img: "https://picsum.photos/250/250?random=14",
    description: "Crisp button-up shirt for formal occasions.",
  },
  {
    id: 15,
    name: "Wrist Watch",
    price: 120.99,
    rating: 4.9,
    img: "https://picsum.photos/250/250?random=15",
    description: "Elegant wristwatch with leather strap.",
  },
  {
    id: 16,
    name: "Sunglasses",
    price: 49.99,
    rating: 4.5,
    img: "https://picsum.photos/250/250?random=16",
    description: "UV-protected sunglasses with modern frame.",
  },
  {
    id: 17,
    name: "Backpack",
    price: 59.99,
    rating: 4.6,
    img: "https://picsum.photos/250/250?random=17",
    description: "Durable backpack with multiple compartments.",
  },
  {
    id: 18,
    name: "Leather Boots",
    price: 89.99,
    rating: 4.8,
    img: "https://picsum.photos/250/250?random=18",
    description: "Sturdy boots made of genuine leather.",
  },
  {
    id: 19,
    name: "Beanie Hat",
    price: 12.99,
    rating: 4.2,
    img: "https://picsum.photos/250/250?random=19",
    description: "Cozy knitted beanie for cold weather.",
  },
  {
    id: 20,
    name: "Formal Trousers",
    price: 54.99,
    rating: 4.4,
    img: "https://picsum.photos/250/250?random=20",
    description: "Slim-fit formal trousers for office wear.",
  },
];

//  Select Div
const productsDiv = document.querySelector(".products");
const productDetails = document.querySelector(".window-product--details");

products.map((p) =>
  productsDiv.insertAdjacentHTML(
    "beforeend",
    `
    <div class="product">
     
      <img src="${p.img}" alt="Prouct Image" class="product-img"/>
     
      <div class ="product-desc">
        
      <p class="product-name">${p.name}</p>

         <div class="product-interact">
           <h3 class="product-price">$ ${p.price}</h3>
          <button class="btn btn-add--cart"> <ion-icon name="bag-outline"></ion-icon> </button>
         </div>
         
         
         </div>
         <p class="product-rating"> <ion-icon name="star-outline" style="color:green; "></ion-icon>${p.rating}</p>
      </div>
    `
  )
);

productsDiv.addEventListener("click", function (e) {
  console.log(e);
  if (!e.target.closest(".btn-add--cart")) return;

  window.alert("You want to add an item.");
});

productDetails.insertAdjacentHTML(
  "afterbegin",
  `

    <img src=${products[0].img}/>

    <div>
     <h1>${products[0].name}</h1>
     <p>${products[0].description} 
  Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quis, mollitia minima ea repellendus enim quibusdam vero, qui neque sequi sunt ratione ut fuga commodi quas quisquam harum vitae alias id blanditiis placeat.</p>

   <h2>$ ${products[0].price}</h2>

    </div>

  `
);
