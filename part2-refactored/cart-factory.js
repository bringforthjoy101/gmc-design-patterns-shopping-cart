/**
 * Part 2 — Refactor: Factory Pattern
 *
 * A factory function creates cart item objects with validation built in.
 * The cart itself uses the Module pattern for encapsulation.
 *
 * Factory responsibilities:
 *   - Validate inputs before creating an item
 *   - Add computed properties (e.g. subtotal)
 *   - Provide a consistent item shape across the system
 *
 * Benefits over procedural:
 *   - Item creation logic is centralised and reusable
 *   - Validation happens in one place — not scattered in every addItem call
 *   - Easy to extend (e.g. add discounts, categories) without changing the cart
 */

// ── Factory Function ───────────────────────────────────────────────────────────

/**
 * Creates a validated cart item.
 *
 * @param {string} name     - Item name (non-empty string)
 * @param {number} quantity - Positive integer
 * @param {number} price    - Positive number (price per unit)
 * @returns {{ name, quantity, price, subtotal: () => number }}
 */
function createCartItem(name, quantity, price) {
  // ── Validation ─────────────────────────────────────────────────────────────
  if (typeof name !== "string" || name.trim() === "") {
    throw new Error("Item name must be a non-empty string.");
  }
  if (!Number.isInteger(quantity) || quantity < 1) {
    throw new Error(`Quantity must be a positive integer. Got: ${quantity}`);
  }
  if (typeof price !== "number" || price <= 0) {
    throw new Error(`Price must be a positive number. Got: ${price}`);
  }

  // ── Return the item object ─────────────────────────────────────────────────
  return {
    name:     name.trim(),
    quantity,
    price,
    subtotal() { return this.quantity * this.price; },
    toString() { return `${this.name} (x${this.quantity}) - ${this.subtotal().toFixed(2)} TND`; },
  };
}

// ── Cart (Module encapsulation) ────────────────────────────────────────────────

const FactoryCart = (function () {
  let _items = [];

  return {
    /**
     * Add an item using the factory for creation + validation.
     */
    addItem(name, quantity, price) {
      const newItem = createCartItem(name, quantity, price); // factory call

      const existing = _items.find(i => i.name === newItem.name);
      if (existing) {
        existing.quantity += newItem.quantity;
        console.log(`Updated "${existing.name}" quantity to ${existing.quantity}.`);
      } else {
        _items.push(newItem);
        console.log(`Added "${newItem.name}" to cart.`);
      }
    },

    viewCart() {
      if (_items.length === 0) { console.log("Cart is empty."); return; }
      console.log("\n--- Cart ---");
      _items.forEach(item => console.log(item.toString()));
      const total = _items.reduce((sum, i) => sum + i.subtotal(), 0);
      console.log(`Total: ${total.toFixed(2)} TND`);
      console.log("------------\n");
    },

    removeItem(name) {
      const before = _items.length;
      _items = _items.filter(i => i.name !== name);
      _items.length < before
        ? console.log(`"${name}" removed from cart.`)
        : console.log(`"${name}" not found in cart.`);
    },

    clearCart() {
      _items = [];
      console.log("Cart cleared.");
    },

    getTotal()  { return _items.reduce((sum, i) => sum + i.subtotal(), 0); },
    getItems()  { return _items.map(i => ({ name: i.name, quantity: i.quantity, price: i.price })); },
  };
})();

// ─── Demo ─────────────────────────────────────────────────────────────────────
console.log("=== Factory Pattern Shopping Cart ===\n");

FactoryCart.addItem("Apple",  2, 1.5);
FactoryCart.addItem("Orange", 3, 2.0);
FactoryCart.addItem("Banana", 1, 0.75);

FactoryCart.viewCart();

FactoryCart.removeItem("Apple");
FactoryCart.viewCart();

FactoryCart.addItem("Orange", 2, 2.0);
FactoryCart.viewCart();

// Factory validates inputs — bad data throws before touching the cart
console.log("--- Validation Demo ---");
try { FactoryCart.addItem("",       1, 1.0); } catch (e) { console.log("Caught:", e.message); }
try { FactoryCart.addItem("Grapes", 0, 1.0); } catch (e) { console.log("Caught:", e.message); }
try { FactoryCart.addItem("Mango",  1, -5);  } catch (e) { console.log("Caught:", e.message); }
console.log("");

FactoryCart.clearCart();
FactoryCart.viewCart();

module.exports = { createCartItem, FactoryCart };
