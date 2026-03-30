# Reflection Report — Design Patterns vs Procedural Programming

## What challenges did you face during the refactor?

The most immediate challenge was **identifying what to protect**. In the procedural version, the `cart` array is a plain global variable — any function, anywhere in the codebase, can read or overwrite it without restriction. During the refactor, I had to consciously decide which parts of the cart's state were "private" (the items array, internal helpers) and which were "public" (the API surface: `addItem`, `viewCart`, etc.). This distinction doesn't exist in procedural code, so it required a shift in thinking before writing a single line.

A second challenge appeared with the **Singleton pattern**: JavaScript doesn't natively prevent a class from being instantiated. Enforcing the singleton constraint required using a private static field (`static #instance`) and throwing an error in the constructor if an instance already existed — a pattern that isn't obvious without prior design pattern exposure.

Finally, the **Factory pattern** forced me to think about **where validation belongs**. In the procedural version, validation (if any) would be duplicated across every function that creates or modifies items. Moving it into `createCartItem` centralised it — but it required rethinking the flow so that items are never constructed directly.

---

## How did using a design pattern improve the code?

Each pattern addressed a specific weakness in the procedural approach:

- **Module Pattern** eliminated global state pollution. The `_items` array is now inside a closure and completely unreachable from outside the module. This prevents accidental overwrites and makes the code far easier to reason about.

- **Singleton Pattern** made it impossible to accidentally create a second cart with a separate, conflicting state. In a real app (e.g., an e-commerce checkout), having two cart instances would be a critical bug. The singleton guarantees one source of truth.

- **Factory Pattern** centralised item creation and moved validation to a single, reusable function. Instead of repeating checks in every call site, any code that needs a cart item just calls `createCartItem()` and gets back a validated, consistently-shaped object. Adding a new rule (e.g., maximum quantity of 100) means changing one function, not hunting through the codebase.

---

## When would you choose a design pattern over procedural code?

Procedural code is fine for small, self-contained scripts where state doesn't need to be protected and the logic won't grow. For anything beyond that, design patterns become valuable:

- **Choose a pattern** when the system has shared state that multiple parts of the code interact with (Singleton, Module), when object creation is complex or needs to be consistent (Factory), or when you need to decouple components that need to communicate (Observer, Strategy).

- **Stick with procedural** for quick utility scripts, one-off data processing tasks, or situations where adding structure would cost more time than it saves.

The core principle is **growth and maintenance**. Procedural code becomes a liability as a project scales: global variables collide, functions grow bloated, and bugs become hard to isolate. Design patterns impose structure upfront that pays dividends when requirements change — which they always do.
