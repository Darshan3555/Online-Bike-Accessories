const cartData = JSON.parse(localStorage.getItem("cart")) || {};
const itemsContainer = document.getElementById("checkout-items");
const totalEl = document.getElementById("checkout-total");
let total = 0;
for (const id in cartData) {
const item = cartData[id];
// Create container for item + remove button
const itemEl = document.createElement("p");
itemEl.textContent = `${item.name} x${item.qty} = ₹${item.qty * item.price}`;
// Create Remove button
const removeBtn = document.createElement("button");
removeBtn.textContent = "Remove";
removeBtn.style.marginLeft = "12px";
removeBtn.style.padding = "3px 8px";
removeBtn.style.backgroundColor = "#ff4d4d";
removeBtn.style.color = "white";
removeBtn.style.border = "none";
removeBtn.style.borderRadius = "4px";
removeBtn.style.cursor = "pointer";
// Remove button click handler
removeBtn.onclick = () => {
delete cartData[id]; // Remove this item by id from the cart object
localStorage.setItem("cart", JSON.stringify(cartData)); // Update storage
// Remove this item's <p> element from the DOM
itemsContainer.removeChild(itemEl);
// Recalculate total
let newTotal = 0;
for (const key in cartData) {
const i = cartData[key];
newTotal += i.qty * i.price;
}
totalEl.textContent = `Total: ₹${newTotal}`;
};
itemEl.appendChild(removeBtn);
itemsContainer.appendChild(itemEl);
total += item.qty * item.price;
}
totalEl.textContent = `Total: ₹${total}`;
