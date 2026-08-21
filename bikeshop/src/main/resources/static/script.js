const products = [
  { id: 1, name: "Helmet", price: 499, image: "https://pngimg.com/uploads/motorcycle_helmets/motorcycle_helmets_PNG9660.png?text=Helmet"},
  { id: 2, name: "Bike Lock", price: 199, image: "https://i5.walmartimages.com/asr/99b16df0-deec-4f75-825c-5b05b514214a_2.6170c5cf482c819f5d3e617e4d39c26f.jpeg?text=Lock" },
  { id: 3, name: "Gloves", price: 299, image: "https://th.bing.com/th/id/OIP.-iwp6cnILSLCAN8KCOpWuwAAAA?r=0&rs=1&pid=ImgDetMain?text=Gloves" },
  { id: 4, name: "LED Lights", price: 399, image: "https://m.media-amazon.com/images/I/81neOtuJgjL._AC_SL1500_.jpg?text=Lights" },
  { id: 5, name: "Bell", price: 250, image: "https://bikepackersmagazine.com/wp-content/uploads/2020/08/BONMIXC-Bike-Bell-Brass-Mini.jpg?text=Lights" },
  { id: 6, name: "Cycling Computer", price: 3500, image: "https://m.media-amazon.com/images/I/61hfqNruP0L._AC_SL1399_.jpg?text=Lights" },
  { id: 7, name: "Pump", price: 450, image: "https://th.bing.com/th/id/OIP.WLkJKLbfSdfaDw5eBOfVhAHaHa?r=0&rs=1&pid=ImgDetMain?text=Lights" },
  { id: 8, name: "Chain", price: 700, image: "https://thumbs.dreamstime.com/z/bicycle-chain-white-background-56249907.jpg?text=Lights" },
  { id: 9, name: "Tire Repair Kit", price: 350, image: "https://s3.us-west-1.wasabisys.com/nexavix/ecommerce/sacramento/gWvFBlW1-25097.jpg?text=Lights" },
  { id: 10, name: "Mudguard", price: 400, image: "https://m.media-amazon.com/images/I/61C8hpHjSYL._AC_SL1500_.jpg?text=Lights" },
  { id: 11, name: "Kickstand", price: 350, image: "https://m.media-amazon.com/images/I/71HZ+y53i4L._AC_SL1500_.jpg?text=Lights" },
  { id: 12, name: "Handlebar Tape", price: 500, image: "https://th.bing.com/th/id/OIP.Ft-oZzwIYIZO9Zo5mb_jGAHaHa?r=0&rs=1&pid=ImgDetMain?text=Lights" },
  { id: 13, name: "Bike Basket", price: 1500, image: "https://th.bing.com/th/id/OIP.kzsrUIFfuZsfhb56k8wDugHaHa?w=180&h=180&c=7&r=0&o=7&pid=1.7&rm=3?text=Lights" },
  { id: 14, name: "Rear Rack", price: 1800, image: "https://th.bing.com/th/id/OIP.5ZNRz_jfywaCVB3XxIe_AQHaHa?r=0&rs=1&pid=ImgDetMain?text=Lights" },
  { id: 15, name: "Cycling Jersey", price: 2200, image: "https://litb-cgis.rightinthebox.com/images/640x640/202205/bps/product/inc/omsuws1653363613424.jpg?fmt=webp&v=1?text=Lights" },
  { id: 16, name: "Cycling Shorts", price: 1500, image: "https://image.hm.com/assets/hm/1e/8e/1e8ea9f57674b30a809dde5f10177d6ee596b9ec.jpg?imwidth=820?text=Lights" },
  { id: 17, name: "Sunglasses", price: 900, image: "https://i5.walmartimages.com/asr/e3973872-c0dd-4e5e-931f-866b7abd81b6.41e911c992346a8d23c984e230c15a7f.jpeg?text=Lights" },
  { id: 18, name: "Bike Multi-tool", price: 1100, image: "https://m.media-amazon.com/images/I/81ktC5gsiTL.jpg?text=Lights" },
  { id: 19, name: "Saddle", price: 399, image: "https://images-na.ssl-images-amazon.com/images/I/61LcwW2CwNL._SL1000_.jpg?text=Lights" },
  { id: 20, name: "Water Bottle", price: 2500, image: "https://th.bing.com/th/id/OIP.wTUrDJQnM82T1gztp2jc3QHaHa?r=0&rs=1&pid=ImgDetMain?text=Lights" },
  { id: 21, name: "Jacket", price: 1000, image: "https://img.shopstyle-cdn.com/sim/7e/1f/7e1fc1242df1d4f00eb1053b92e7ecf7_best/super-bikers-mens-motorbike-jacket-waterproof-cordura-textile-motorcycle-jacket-long-sleeve-zipper-hi-vis-bike-rider-jacket-as8.jpg?text=Jacket" },
  { id: 22, name: "Vega", price: 699, category: "Helmets", image: "https://www.google.com/url?sa=i&url=https%3A%2F%2Fbandidospitstop.com%2Fproducts%2Fvega-buds-dx-of-beetle-yellow-black&psig=AOvVaw08Ex8JWHpDgYYkHb4fq10o&ust=1751313325587000&source=images&cd=vfe&opi=89978449&ved=2ahUKEwjetMjWtJeOAxVrSWwGHXx8C_sQjRx6BAgAEBk" },
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
  document.getElementById("cart-count").innerText = cart.length;
}

function addToCart(productId) {
  cart.push(productId);
  saveCart();
}

document.addEventListener("DOMContentLoaded", () => {
  const productList = document.getElementById("product-list");
  if (productList) {
    products.forEach(p => {
      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML = `
        <img src="${p.image}" alt="${p.name}" />
        <h4>${p.name}</h4>
        <p>₹${p.price}</p>
        <button onclick="addToCart(${p.id})">Add to Cart</button>
      `;
      productList.appendChild(card);
    });
    saveCart();
  }
document.getElementById("placeOrderBtn").addEventListener("click", function () {
      const fullName = document.getElementById("fullName").value.trim();
      const street = document.getElementById("street").value.trim();
      const city = document.getElementById("city").value.trim();
      const pincode = document.getElementById("pincode").value.trim();

      if (!fullName || !street || !city || !pincode) {
        alert("⚠️ Please fill in all the fields before placing the order.");
        return;
      }

      // Redirect to order page if all fields are filled
      window.location.href = "order.html";
    });
}
  const checkoutList = document.getElementById("checkout-list");
  if (checkoutList) {
    cart.forEach(id => {
      const product = products.find(p => p.id === id);
      const li = document.createElement("li");
      li.textContent = `${product.name} - ₹${product.price}`;
      checkoutList.appendChild(li);
    });
  }
});
