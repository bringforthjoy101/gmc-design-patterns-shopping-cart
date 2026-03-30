/**
 * Part 2 — Refactor: Singleton Pattern
 *
 * Guarantees only ONE cart instance exists for the entire application.
 * Any code that calls ShoppingCart.getInstance() gets the exact same object.
 *
 * Benefits over procedural:
 *   - Prevents multiple conflicting cart states
 *   - Central, consistent access point
 *   - Encapsulated state (private class field)
 */

class ShoppingCart {
  // Private static instance — only one allowed
  static #instance = null;

  // Private items list — not accessible outside the class
  #items = [];

  constructor() {
    // Enforce singleton — throw if someone tries `new ShoppingCart()` directly
    if (ShoppingCart.#instance) {
      throw new Error(
        "ShoppingCart is a Singleton. Use ShoppingCart.getInstance() instead of new."
      );
    }
  }

  /**
   * Returns the single shared cart instance.
   * Creates it on first call; returns the same object on every subsequent call.
   *
   * @returns {ShoppingCart}
   */
  static getInstance() {
    if (!ShoppingCart.#instance) {
      ShoppingCart.#instance = new ShoppingCart();
    }
    return ShoppingCart.#instance;
  }

  // ── Private helpers ────────────────────────────────────────────────────────
  #find(name) {
    return this.#items.find(item => item.name === name) ?? null;
  }

  #total() {
    return this.#items.reduce((sum, item) => sum + item.quantity * item.price, 0);
  }

  // ── Public methods ─────────────────────────────────────────────────────────

  addItem(name, quantity, price) {
    const existing = this.#find(name);
    if (existing) {
      existing.quantity += quantity;
      console.log(`Updated "${name}" quantity to ${existing.quantity}.`);
    } else {
      this.#items.push({ name, quantity, price });
      console.log(`Added "${name}" to cart.`);
    }
  }

  viewCart() {
    if (this.#items.length === 0) {
      console.log("Cart is empty.");
      return;
    }
    console.log("\n--- Cart ---");
    this.#items.forEach(({ name, quantity, price }) => {
      console.log(`${name} (x${quantity}) - ${(quantity * price).toFixed(2)} TND`);
    });
    console.log(`Total: ${this.#total().toFixed(2)} TND`);
    console.log("------------\n");
  }

  removeItem(name) {
    const before = this.#items.length;
    this.#items = this.#items.filter(item => item.name !== name);
    this.#items.length < before
      ? console.log(`"${name}" removed from cart.`)
      : console.log(`"${name}" not found in cart.`);
  }

  clearCart() {
    this.#items = [];
    console.log("Cart cleared.");
  }

  getTotal()  { return this.#total(); }
  getItems()  { return this.#items.map(i => ({ ...i })); }
}

// ─── Demo ─────────────────────────────────────────────────────────────────────
console.log("=== Singleton Pattern Shopping Cart ===\n");

// Both variables point to the EXACT same object
const cart1 = ShoppingCart.getInstance();
const cart2 = ShoppingCart.getInstance();
console.log("Same instance?", cart1 === cart2, "\n"); // true

cart1.addItem("Apple",  2, 1.5);
cart1.addItem("Orange", 3, 2.0);

// cart2 sees the same items — it's the same cart
cart2.addItem("Banana", 1, 0.75);

cart1.viewCart(); // shows Apple + Orange + Banana

cart1.removeItem("Apple");
cart1.viewCart();

cart1.clearCart();
cart1.viewCart();

// Prove the constructor is protected
try {
  const bad = new ShoppingCart();
} catch (e) {
  console.log("Caught expected error:", e.message);
}

module.exports = { ShoppingCart };
