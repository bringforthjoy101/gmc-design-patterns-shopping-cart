/**
 * Part 2 — Refactor: Module Pattern
 *
 * All cart state and logic are encapsulated inside a closure (IIFE).
 * Nothing leaks into the global scope. External code only sees
 * what the module explicitly returns via the public API.
 *
 * Benefits over procedural:
 *   - No global variables that can be accidentally overwritten
 *   - Clear public/private boundary
 *   - State is protected inside the closure
 */

const CartModule = (function () {
  // ── Private state — invisible outside the module ───────────────────────────
  let _items = [];

  // ── Private helpers ────────────────────────────────────────────────────────
  function _findItem(name) {
    return _items.find(item => item.name === name) ?? null;
  }

  function _calcTotal() {
    return _items.reduce((sum, item) => sum + item.quantity * item.price, 0);
  }

  // ── Public API ─────────────────────────────────────────────────────────────
  return {
    /**
     * Add an item. Updates quantity if the item already exists.
     */
    addItem(name, quantity, price) {
      const existing = _findItem(name);
      if (existing) {
        existing.quantity += quantity;
        console.log(`Updated "${name}" quantity to ${existing.quantity}.`);
      } else {
        _items.push({ name, quantity, price });
        console.log(`Added "${name}" to cart.`);
      }
    },

    /**
     * Print all items and the total.
     */
    viewCart() {
      if (_items.length === 0) {
        console.log("Cart is empty.");
        return;
      }
      console.log("\n--- Cart ---");
      _items.forEach(({ name, quantity, price }) => {
        console.log(`${name} (x${quantity}) - ${(quantity * price).toFixed(2)} TND`);
      });
      console.log(`Total: ${_calcTotal().toFixed(2)} TND`);
      console.log("------------\n");
    },

    /**
     * Remove an item by name.
     */
    removeItem(name) {
      const before = _items.length;
      _items = _items.filter(item => item.name !== name);
      _items.length < before
        ? console.log(`"${name}" removed from cart.`)
        : console.log(`"${name}" not found in cart.`);
    },

    /**
     * Clear the entire cart.
     */
    clearCart() {
      _items = [];
      console.log("Cart cleared.");
    },

    /**
     * Return the current total (useful for other modules).
     */
    getTotal() {
      return _calcTotal();
    },

    /**
     * Return a snapshot of the cart (immutable copy).
     */
    getItems() {
      return _items.map(i => ({ ...i }));
    },
  };
})();

// ─── Demo ─────────────────────────────────────────────────────────────────────
console.log("=== Module Pattern Shopping Cart ===\n");

CartModule.addItem("Apple",  2, 1.5);
CartModule.addItem("Orange", 3, 2.0);
CartModule.addItem("Banana", 1, 0.75);

CartModule.viewCart();

CartModule.removeItem("Apple");
CartModule.viewCart();

CartModule.addItem("Orange", 2, 2.0);
CartModule.viewCart();

CartModule.clearCart();
CartModule.viewCart();

module.exports = { CartModule };
