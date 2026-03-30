/**
 * Part 1: Procedural Shopping Cart
 *
 * Uses global variables and plain functions.
 * No encapsulation — all state lives in the global scope.
 */

// ─── Global State ─────────────────────────────────────────────────────────────

var cart = [];

// ─── Functions ────────────────────────────────────────────────────────────────

/**
 * Add an item to the cart.
 * If the item already exists, increase its quantity.
 *
 * @param {string} name
 * @param {number} quantity
 * @param {number} price - price per unit
 */
function addItem(name, quantity, price) {
  // Check if item already exists in cart
  for (var i = 0; i < cart.length; i++) {
    if (cart[i].name === name) {
      cart[i].quantity += quantity;
      console.log('Updated "' + name + '" quantity to ' + cart[i].quantity);
      return;
    }
  }

  // Item not found — add new entry
  cart.push({ name: name, quantity: quantity, price: price });
  console.log('Added "' + name + '" to cart.');
}

/**
 * Display all items in the cart with their subtotals and the grand total.
 */
function viewCart() {
  if (cart.length === 0) {
    console.log("Cart is empty.");
    return;
  }

  console.log("\n--- Cart ---");

  var total = 0;

  for (var i = 0; i < cart.length; i++) {
    var item    = cart[i];
    var subtotal = item.quantity * item.price;
    total += subtotal;
    console.log(item.name + " (x" + item.quantity + ") - " + subtotal.toFixed(2) + " TND");
  }

  console.log("Total: " + total.toFixed(2) + " TND");
  console.log("------------\n");
}

/**
 * Remove an item from the cart by name.
 *
 * @param {string} name
 */
function removeItem(name) {
  var initialLength = cart.length;

  cart = cart.filter(function(item) {
    return item.name !== name;
  });

  if (cart.length < initialLength) {
    console.log('"' + name + '" removed from cart.');
  } else {
    console.log('"' + name + '" not found in cart.');
  }
}

/**
 * Clear all items from the cart.
 */
function clearCart() {
  cart = [];
  console.log("Cart cleared.");
}

// ─── Demo ─────────────────────────────────────────────────────────────────────

console.log("=== Procedural Shopping Cart ===\n");

addItem("Apple",  2, 1.5);
addItem("Orange", 3, 2.0);
addItem("Banana", 1, 0.75);

viewCart();

removeItem("Apple");
viewCart();

addItem("Orange", 2, 2.0);  // update existing
viewCart();

clearCart();
viewCart();
