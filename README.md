# Design Patterns — Shopping Cart

Procedural-to-pattern refactor of a shopping cart system in JavaScript.

## Structure

```
gmc-design-patterns-shopping-cart/
├── part1-procedural/
│   └── cart.js              # Global variables + plain functions
├── part2-refactored/
│   ├── cart-module.js       # Module Pattern (IIFE closure)
│   ├── cart-singleton.js    # Singleton Pattern (one instance enforced)
│   └── cart-factory.js      # Factory Pattern (item creation + validation)
└── REFLECTION.md            # 300-word reflection report
```

## Part 1 — Procedural

Plain procedural JavaScript using global `var cart = []` and top-level functions:
- `addItem(name, quantity, price)` — adds or updates an item
- `viewCart()` — prints all items and total
- `removeItem(name)` — removes by name
- `clearCart()` — empties the cart

No encapsulation. Global state is freely accessible and modifiable.

## Part 2 — Refactored

Three patterns implemented:

### Module Pattern (`cart-module.js`)
Uses an IIFE (Immediately Invoked Function Expression) to create a closure.
- `_items` array is private — inaccessible outside the module
- Only the returned object is public
- Eliminates global scope pollution

### Singleton Pattern (`cart-singleton.js`)
Uses a private static class field to enforce one instance.
- `ShoppingCart.getInstance()` always returns the same object
- `new ShoppingCart()` throws if an instance exists
- Multiple variables pointing to the cart share identical state

### Factory Pattern (`cart-factory.js`)
Centralises item creation and validation in `createCartItem()`.
- Validates name, quantity, and price before creating any item
- Bad inputs throw immediately — never reach the cart
- Items have a built-in `subtotal()` and `toString()` method

## Run

```bash
# Part 1
node part1-procedural/cart.js

# Part 2
node part2-refactored/cart-module.js
node part2-refactored/cart-singleton.js
node part2-refactored/cart-factory.js
```

## Key Takeaway

| | Procedural | Design Pattern |
|---|---|---|
| State protection | ❌ Global, exposed | ✅ Encapsulated |
| Instance control | ❌ Unlimited globals | ✅ Singleton enforces one |
| Input validation | ❌ Scattered/missing | ✅ Factory centralises it |
| Scalability | ❌ Gets messy fast | ✅ Structure scales cleanly |
