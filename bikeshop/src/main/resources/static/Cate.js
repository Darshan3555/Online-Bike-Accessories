const categories = [
  "All",
  "Helmets",
  "Gloves",
  "Bike Lights",
  "Fog Lamp",
  "Saddle",
  "Clothing & Apparel",
  "TYRES"
];
const products = [
  { id: 1, name: "Helmet", price: 499, category: "Helmets", image: "https://images.evo.com/imgp/700/100163/438030/fox-rampage-comp-imperial-bike-helmet--front.jpg" },
  { id: 2, name: "Jersey", price: 2200, category: "Clothing & Apparel", image: "https://litb-cgis.rightinthebox.com/images/640x640/202205/bps/product/inc/omsuws1653363613424.jpg" },
  { id: 3, name: "Gloves", price: 299, category: "Gloves", image: "https://th.bing.com/th/id/OIP.-iwp6cnILSLCAN8KCOpWuwAAAA?pid=ImgDet&w=300&h=300" },
  { id: 4, name: "LED Lights", price: 399, category: "Bike Lights", image: "https://m.media-amazon.com/images/I/81neOtuJgjL._AC_SL1500_.jpg" },
  { id: 12, name: "TYRES", price: 500, category: "TYRES", image: "https://cdn.tyreplex.net/uploads/images/tyre_model/original/ceat/zoom/img_main.png?v=2385899&tr=w-400,q-60" },
  { id: 6, name: "Bike Foglamp", price: 3500, category: "Fog Lamp", image: "https://tse1.mm.bing.net/th/id/OIP.DRUIykcGXLPp49mJI9joZAHaF9?r=0&w=720&h=580&rs=1&pid=ImgDetMain&o=7&rm=3" },
  { id: 7, name: "Saddle Box", price: 450, category: "Saddle", image: "https://img.freepik.com/premium-psd/saddle-box-bike-back-side-grey_1100418-745.jpg" },
  { id: 8, name: "Saddle Box", price: 700, category: "Saddle", image: "https://img.freepik.com/premium-psd/saddle-box-bike-back-top_1100418-806.jpg" },
  { id: 9, name: "Lights", price: 350, category: "Bike Lights", image: "https://media.istockphoto.com/photos/bicycle-safety-lights-picture-id124421435?b=1&k=20&m=124421435&s=170667a&w=0&h=tlN9ZFWieSKk1RwyZfTyLOJIqUpRJtY6j_DUTVv6kD0=" },
  { id: 10, name: "Saddle Box", price: 400, category: "Saddle", image: "https://www.adventuremoto.com.au/assets/alt_3/K0DV17ST.jpg?20211125161039" },
  { id: 11, name: "TYRES", price: 350, category: "TYRES", image: "https://www.ceat.com/content/dam/ceat/product-images/motorcycle/puncture-safe---zoom-x3/sku_120.png" },
  { id: 12, name: "Bike Foglamp", price: 250, category: "Fog Lamp", image: "https://i.ebayimg.com/images/g/HiEAAOSwzeVjIjeo/s-l1600.jpg" },
  { id: 13, name: "Helmet", price: 1500, category: "Helmets", image: "https://www.kmxhelmets.com/wp-content/uploads/2022/08/Axor-Helmets-Model-Hunter-8.jpg" },
  { id: 14, name: "Vega", price: 1800, category: "Helmets", image: "https://ridersjunction.com/wp-content/uploads/2022/03/Vega-Bolt-Bunny-Black-Neon-Blue-Helmet-Riders-Junction.jpg" },
  { id: 15, name: "Bike Foglamp", price: 199, category: "Fog Lamp", image: "https://www.marutisuzuki.com/-/media/marutigeniuneaccessories_27112019/partsimages/2022/06/27/990j0m66t11-010_2.jpg" },
  { id: 16, name: "Shorts", price: 1500, category: "Clothing & Apparel", image: "https://image.hm.com/assets/hm/1e/8e/1e8ea9f57674b30a809dde5f10177d6ee596b9ec.jpg" },
  { id: 17, name: "Sunglasses", price: 900, category: "Clothing & Apparel", image: "https://i5.walmartimages.com/asr/e3973872-c0dd-4e5e-931f-866b7abd81b6.41e911c992346a8d23c984e230c15a7f.jpeg" },
  { id: 18, name: "Gloves", price: 1100, category: "Gloves", image: "https://tse4.mm.bing.net/th/id/OIP.wcQQLNRYrkNIf7wqt2sMfQHaId?r=0&rs=1&pid=ImgDetMain&o=7&rm=3" },
  { id: 19, name: "Vega", price: 1800, category: "Gloves", image: "https://tse3.mm.bing.net/th/id/OIP.1sTIA8Ta8fcTiKj5V5_9OgHaHa?r=0&w=800&h=800&rs=1&pid=ImgDetMain&o=7&rm=3" },
  { id: 20, name: "Water Bottle", price: 2500, category: "Clothing & Apparel", image: "https://th.bing.com/th/id/OIP.wTUrDJQnM82T1gztp2jc3QHaHa?pid=ImgDet&w=300&h=300" },
  { id: 21, name: "Jacket", price: 1000, category: "Clothing & Apparel", image: "https://img.shopstyle-cdn.com/sim/7e/1f/7e1fc1242df1d4f00eb1053b92e7ecf7_best/super-bikers-mens-motorbike-jacket-waterproof-cordura-textile-motorcycle-jacket-long-sleeve-zipper-hi-vis-bike-rider-jacket-as8.jpg" },
  { id: 22, name: "Vega", price: 1600, category: "Helmets", image: "https://ridersjunction.com/wp-content/uploads/2022/03/Vega-Bolt-Bunny-Black-Neon-Blue-Helmet-Riders-Junction.jpg" },
  { id: 23, name: "Biker Shoes", price: 600, category: "Clothing & Apparel", image: "https://strumzo.com/wp-content/uploads/2021/12/4-Alpinestars-Faster-3-Motorcycle-Shoes.png" },
  { id: 24, name: "Shoes", price: 1500, category: "Clothing & Apparel", image: "https://tse4.mm.bing.net/th/id/OIP.jTJhNWbPZaKr78ivXyHuIQHaHa?r=0&w=800&h=800&rs=1&pid=ImgDetMain&o=7&rm=3" },
  { id: 25, name: "TVS Tyres", price: 2000, category: "TYRES", image: "https://th.bing.com/th/id/R.a331615cf2143f5b49d308c3587ac271?rik=t4gkHXEqc2%2baww&riu=http%3a%2f%2fwww.jttyres.co.uk%2fimages%2fuploads%2fDunlop_Scootsmart.jpg&ehk=TAuxjwdoYrSLNbOufwCCTIrOsnhadOEZRhp6t0Z6djk%3d&risl=&pid=ImgRaw&r=0" },
  { id: 26, name: "CEAT Tyres", price: 800, category: "TYRES", image: "https://www.ceat.com/content/dam/ceat/product-images/motorcycle/milaze/sku_120.png" },
  { id: 27, name: "Off Road Tyres", price: 900, category: "TYRES", image: "https://www.maxxis.com/uk/wp-content/uploads/sites/4/2021/02/tyre-image-m7319-754x1024.png" },
  { id: 28, name: "WaterProof Shoes", price: 699, category: "Clothing & Apparel", image: "https://cdn.shopify.com/s/files/1/2593/6702/products/Bela-Race-Pro-Fluro-Yellow-Motorcycle-Leather-Racing-Boots-Sale-Online-Dublin-Ireland-UK-France-4-min_900x.jpg?v=1585167743" },
  { id: 29, name: "Waterproof Gloves", price: 1200, category: "Gloves", image: "https://th.bing.com/th/id/R.30b8eb2a73595733da167c58026c5103?rik=no9p20efwH6bmg&riu=http%3a%2f%2fimg.f.ridersdiscount.com%2fforum%2falpinestars%2falpinestars_tech_heated_gloves_1.jpg&ehk=srCQlSH4tMMzs12lHHoRKSN44ngp9HaGTx6WHgio6Q8%3d&risl=&pid=ImgRaw&r=0" },
  { id: 30, name: "LED Lights", price: 899, category: "Bike Lights", image: "https://images-na.ssl-images-amazon.com/images/I/71S8mkl0OWL._AC_SL1001_.jpg" },
  { id: 31, name: "helmet", price: 899, category: "Helmets", image: "https://www.motostorm.it/images/products/large/caschi_integrali/mthelmets_thunder4_ergo_c7_2.jpg" },
  { id: 32, name: "helmet", price: 899, category: "Helmets", image: "https://tse4.mm.bing.net/th/id/OIP.OJvPWXZfNKfIkBDF9ZRg_gHaHa?rs=1&pid=ImgDetMain&o=7&rm=3" },
  { id: 33, name: "helmet", price: 899, category: "Helmets", image: "https://i.pinimg.com/originals/0b/54/67/0b5467bb2ecf5bb670a2a2b1b88f16a5.jpg" },
  { id: 34, name: "helmet", price: 899, category: "Helmets", image: "https://www.artofhelmets.com/cdn/shop/files/Piastri2022Monaco001.png?v=1695048569" },
  { id: 35, name: "helmet", price: 899, category: "Helmets", image: "https://i.pinimg.com/originals/c3/3f/92/c33f9289669315a47d04281d92fc0513.jpg" },
  { id: 36, name: "helmet", price: 899, category: "Helmets", image: "https://i.pinimg.com/originals/33/a2/70/33a2709e38d58e9556ed9eb5a4104540.jpg" },
  { id: 37, name: "helmet", price: 899, category: "Helmets", image: "https://www.racefans.net/wp-content/uploads/2019/03/racefansdotnet-20190314-112544-11.jpg" },
  { id: 38, name: "helmet", price: 899, category: "Helmets", image: "https://www.censport.com/wp-content/uploads/2018/11/sm1-1030x922.jpg" },
  { id: 39, name: "helmet", price: 899, category: "Helmets", image: "https://tse1.mm.bing.net/th/id/OIP.tpTbokWYt6CM8CNbJB_s0gAAAA?rs=1&pid=ImgDetMain&o=7&rm=3" },
  { id: 40, name: "helmet", price: 899, category: "Helmets", image: "https://nj-design.dk/wp-content/uploads/2024/01/Leonas-Zarikov-1536x1536.jpg" },
  { id: 41, name: "gloves", price: 899, category: "Gloves", image: "https://tse2.mm.bing.net/th/id/OIP.Wgy-fKYZ4xYQzPKXQdGBowHaHa?rs=1&pid=ImgDetMain&o=7&rm=3" },
  { id: 42, name: "gloves", price: 899, category: "Gloves", image: "https://d1o0i0v5q5lp8h.cloudfront.net/helmet/live/assets/images/products/images/tour-tex-2.0-grey-pair1731693770-34385311731693770-3438531.jpg" },
  { id: 43, name: "gloves", price: 899, category: "Gloves", image: "https://tse3.mm.bing.net/th/id/OIP.cugleaFp0ggG8b5v5XavpgHaHa?w=1000&h=1000&rs=1&pid=ImgDetMain&o=7&rm=3" },
  { id: 44, name: "gloves", price: 899, category: "Gloves", image: "https://www.rei.com/media/18fe272a-645a-4fcb-a9d3-bfdae7314e07" },
  { id: 45, name: "Saddle Box", price: 450, category: "Saddle", image: "https://rukminim1.flixcart.com/image/832/832/kh5607k0-0/two-wheeler-saddlebag/8/m/b/safari-bike-side-box-studds-original-imafx8ehk3j75w2v.jpeg?q=70" },
  { id: 46, name: "Saddle Box", price: 450, category: "Saddle", image: "https://www.motomail.co.nz/user/images/5018_300_300.jpg?t=1903261010" },
  { id: 47, name: "Saddle Box", price: 450, category: "Saddle", image: "https://cdn.givi.co.id/storage/photos/shares/products/photos/v56n_maxia_4/v56n_thumbnail.jpg" },
  { id: 48, name: "Saddle Box", price: 450, category: "Saddle", image: "https://tse1.mm.bing.net/th/id/OIP.d3usjhQ3z_iiTV64u68OAQHaE8?pid=ImgDet&w=474&h=316&rs=1&o=7&rm=3" },
  { id: 49, name: "Saddle Box", price: 450, category: "Saddle", image: "https://5ororwxhikoqrij.ldycdn.com/cloud/iqBpkKioRiiSkmqmmklkj/motorcycle-side-box.jpg" },
  { id: 50, name: "CEAT Tyres", price: 800, category: "TYRES", image: "https://www.vredestein.co.in/content/dam/orbit/vresdestein/twt/Centauro_1920x1024.jpg" },
  { id: 51, name: "CEAT Tyres", price: 800, category: "TYRES", image: "https://stat.overdrive.in/wp-content/uploads/2024/02/Untitled-design-2024-02-08T122322.989-900x506.png" },
  { id: 52, name: "CEAT Tyres", price: 800, category: "TYRES", image: "https://www.apollotyres.com/content/dam/orbit/syncforce/products/1642/T0013864.png" },
  { id: 53, name: "CEAT Tyres", price: 800, category: "TYRES", image: "https://tse4.mm.bing.net/th/id/OIP.lg6E_k43gp7HqPgUbWL3KAHaHb?rs=1&pid=ImgDetMain&o=7&rm=3" },
  { id: 53, name: "CEAT Tyres", price: 800, category: "TYRES", image: "https://tse4.mm.bing.net/th/id/OIP.lg6E_k43gp7HqPgUbWL3KAHaHb?rs=1&pid=ImgDetMain&o=7&rm=3" },
  { id: 54, name: "Jersey", price: 2200, category: "Clothing & Apparel", image: "https://tse4.mm.bing.net/th/id/OIP.S9CTQ6Bdc0hx89MlxLqLtwAAAA?rs=1&pid=ImgDetMain&o=7&rm=3" },
  { id: 55, name: "Jersey", price: 2200, category: "Clothing & Apparel", image: "https://tse2.mm.bing.net/th/id/OIP.eoT0TRlDKzGkj1O-C5Fm5QHaHa?rs=1&pid=ImgDetMain&o=7&rm=3" },
  { id: 56, name: "Jersey", price: 2200, category: "Clothing & Apparel", image: "https://down-ph.img.susercontent.com/file/ed9821a828fa4954aab2ccec01d19eb4" },
  { id: 57, name: "LED Lights", price: 499, category: "Bike Lights", image: "https://tse3.mm.bing.net/th/id/OIP.iMAWKYdfpgvgb3ieI1BmuAHaHa?rs=1&pid=ImgDetMain&o=7&rm=3" },
  { id: 58, name: "LED Lights", price: 599, category: "Bike Lights", image: "https://tse3.mm.bing.net/th/id/OIP.ZcP_I6q0GNjdXv6cr1lWNgHaEK?rs=1&pid=ImgDetMain&o=7&rm=3" },
  { id: 59, name: "LED Lights", price: 699, category: "Bike Lights", image: "https://tse3.mm.bing.net/th/id/OIP.ZcP_I6q0GNjdXv6cr1lWNgHaEK?rs=1&pid=ImgDetMain&o=7&rm=3" },
  { id: 60, name: "LED Lights", price: 799, category: "Bike Lights", image: "https://cdn.mos.cms.futurecdn.net/qRHrMAnQZbJPWJCv5NBMXT.jpg" },
  { id: 61, name: "Bike Foglamp", price: 3500, category: "Fog Lamp", image: "https://vaishnu.com/wp-content/uploads/2022/11/6.jpg" },
  { id: 62, name: "Bike Foglamp", price: 3500, category: "Fog Lamp", image: "https://rukminim2.flixcart.com/image/416/416/xif0q/vehicle-light-bulb/6/i/c/9-highpower-highbeam120w-original-hjg-fog-lamps-for-bikes-dual-original-imagnmfxptv4fyzb.jpeg?q=70&crop=false" },
  { id: 63, name: "Bike Foglamp", price: 3500, category: "Fog Lamp", image: "https://vaishnu.com/wp-content/uploads/2022/07/Untitled-11.jpg" },
];

const categoryContainer = document.getElementById("category-filters");
const productList = document.getElementById("product-list");
const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");
const checkoutBtn = document.getElementById("checkout-btn");

let currentCategory = "All";
const cart = {};
let selectedProduct = null;

categories.forEach(cat => {
  const btn = document.createElement("button");
  btn.innerText = cat;
  btn.addEventListener("click", () => {
    document.querySelectorAll("#category-filters button").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    displayProducts(cat === "All" ? products : products.filter(p => p.category === cat));
  });
  categoryContainer.appendChild(btn);
});

document.querySelector("#category-filters button").classList.add("active");
displayProducts(products);

function displayProducts(items) {
  productList.innerHTML = "";
  if (items.length === 0) {
    productList.innerHTML = "<p>No products found.</p>";
    return;
  }
  items.forEach(p => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <img src="${p.image}" alt="${p.name}" />
      <span class="category-label">${p.category}</span>
      <h4>${p.name}</h4>
      <p>₹${p.price}</p>
      <div class="product-btns">
        <button class="add-to-cart-btn" data-id="${p.id}">Add to Cart</button>
        <button class="buy-now-btn" data-id="${p.id}">Buy Now</button>
      </div>
    `;
    productList.appendChild(card);
  });
}

function isWearable(product) {
  const name = product.name.toLowerCase();
  return name.includes("helmet") || name.includes("jacket") || name.includes("jersey") || name.includes("shorts") || name.includes("gloves");
}

productList.addEventListener("click", (e) => {
  if (e.target.classList.contains("add-to-cart-btn")) {
    const id = e.target.dataset.id;
    selectedProduct = products.find(p => p.id == id);
    if (!selectedProduct) return;

    const modal = document.getElementById("confirm-modal");
    modal.classList.remove("hidden");

    // Show size/gender only for wearable items
    if (isWearable(selectedProduct)) {
      document.getElementById("helmet-options").style.display = "block";
    } else {
      document.getElementById("helmet-options").style.display = "none";
    }

    document.getElementById("size-select").value = "";
    document.getElementById("gender-select").value = "";
  }

  if (e.target.classList.contains("buy-now-btn")) {
    const id = e.target.dataset.id;
    const product = products.find(p => p.id == id);
    if (!product) return;

    let orderDetails = {
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image
    };

    // If wearable, prompt for size and gender before redirect
    if (isWearable(product)) {
      const size = prompt("Enter size (S/M/L/XL):");
      const gender = prompt("Enter gender (Male/Female):");

      if (!size || !gender) {
        alert("Both size and gender are required.");
        return;
      }

      orderDetails.name += ` (Size: ${size}, Gender: ${gender})`;
    }

    localStorage.setItem("buyNowItem", JSON.stringify(orderDetails));
    window.location.href = "address.html"; // 🚀 redirect to address page
  }
});

document.getElementById("confirm-add-btn").addEventListener("click", () => {
  const modal = document.getElementById("confirm-modal");
  if (!selectedProduct) return;

  let key = selectedProduct.id;
  let name = selectedProduct.name;

  if (isWearable(selectedProduct)) {
    const size = document.getElementById("size-select").value;
    const gender = document.getElementById("gender-select").value;

    if (!size || !gender) {
      alert("Please select both size and gender.");
      return;
    }

    key = `${selectedProduct.id}-${size}-${gender}`;
    name = `${selectedProduct.name} (Size: ${size}, Gender: ${gender})`;
  }

  if (cart[key]) {
    cart[key].qty++;
  } else {
    cart[key] = { name, price: selectedProduct.price, qty: 1 };
  }

  updateCartUI();
  modal.classList.add("hidden");
  selectedProduct = null;
});

function updateCartUI() {
  cartItems.innerHTML = "";
  let total = 0;
  for (const id in cart) {
    const item = cart[id];
    const li = document.createElement("li");
    li.textContent = `${item.name} x${item.qty}`;
    const priceSpan = document.createElement("span");
    priceSpan.textContent = ` ₹${(item.price * item.qty).toFixed(2)}`;
    li.appendChild(priceSpan);
    cartItems.appendChild(li);
    total += item.price * item.qty;
  }
  cartTotal.textContent = `Total: ₹${total.toFixed(2)}`;
  checkoutBtn.disabled = total === 0;
}

checkoutBtn.addEventListener("click", () => {
  if (Object.keys(cart).length === 0) {
    alert("Your cart is empty!");
    return;
  }
  localStorage.setItem("cart", JSON.stringify(cart));
  window.location.href = "checkout.html";
});