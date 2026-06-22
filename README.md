Take-Home Bundle Builder — Technical README
==========================================

Purpose
-------

This README is written for senior developers who will maintain, extend, or integrate with this project. It documents architecture, data contracts, runtime behavior, persistence semantics, performance considerations, testing guidance, and recommended extension points.

Quick links
- [src/context/ReviewContext.tsx](src/context/ReviewContext.tsx)
- [src/utils/review](src/utils/review)
- [src/types](src/types)
- [src/data/products.json](src/data/products.json)
- [src/data/review.json](src/data/review.json)

Run & build (from a clean clone)
--------------------------------

Prerequisites:

- Node.js 18 LTS or newer (18+). Use `nvm`/`nvs` if you need to manage versions.
- Git and an internet connection to fetch npm packages.

Quick clone, install, and run locally:

```bash
git clone https://github.com/RizkUssef/Take-Home-Bundle-Builder.git
cd Take-Home-Bundle-Builder
npm install
npm run dev
# open http://localhost:5173 in your browser (Vite default)
```

Build for production and preview the built output:

```bash
npm run build
npm run preview
# preview runs a local static server (port printed by the command)
```

Notes:

- `npm run build` runs `tsc -b` then `vite build` (see `package.json`). Ensure TypeScript compiles without errors.
- If you prefer `pnpm` or `yarn`, commands are compatible after installing dependencies with the chosen package manager.
- If the dev server port conflicts, Vite will prompt to use another port or you can set `PORT` in the environment.


High-level architecture
-----------------------

- Client-side React SPA (Vite + TypeScript).
- Single source of truth for selections via `ReviewContext`.
- Builder UI (steps, `ProductCard`, `VariantSelector`) on the left; Review UI (`ProductList`, `ProductDisplay`, `TotalPrice`, `Checkout`) on the right.
- Utilities under `src/utils/review` implement pure parsing and totals logic.

Core invariants
---------------

- `reviewData` is authoritative. Do not maintain two-way mirrored state between context and components.
- Variant-level tracking is required: the app uses composite ids of the form `productId::variantId` to identify unique variant selections.
- Persistence to localStorage is explicit via `saveReview()`; initial load looks for the saved snapshot and falls back to seed data.

Type & data contracts
---------------------

Key types live in `src/types`.

- `ReviewData` (summary):

```ts
type ReviewData = {
  cameras: ReviewCamera[];
  sensors: ReviewSensor[];
  accessories: ReviewAccessory[];
  plans: ReviewPlan[];
  shipping: ReviewShipping[];
}
```

- Minimal review item shape expected by utilities:

```ts
type ReviewItem = {
  id: string; // composite id: productId::variantId
  name: string;
  image?: string;
  price: number | string;
  compareAtPrice?: number | string | null;
  quantity: number;
}
```

Implementation notes — ReviewContext
-----------------------------------

File: [src/context/ReviewContext.tsx](src/context/ReviewContext.tsx)

Public API (what `useReview()` returns):

- `reviewData: ReviewData`
- `toggleProduct(category: keyof ReviewData, product: any, quantity?: number): void`
- `updateQuantity(category: keyof ReviewData, id: string, quantity: number): void`
- `getTotals(): { current: number; original: number }`
- `saveReview(): void` — persist snapshot to localStorage under `bundle_builder_saved`.

Behavioral details:
- `toggleProduct` delegates to `toggleInList` which returns a new array (immutable update). Items that are added should follow the `ReviewItem` shape.
- `updateQuantity` maps over the category array and replaces the matching `id` entry with a shallow-copied object with updated `quantity`.
- `getTotals` delegates to `calculateTotals` which uses `parsePrice` for normalization.

Variant handling and UI contract
--------------------------------

- Composite id scheme: store variant-level selections as `productId::variantId` in `reviewData`.
- `ProductCard` binds the `QuantityStepper` to the currently selected variant. When the active variant changes, the stepper shows the quantity for that variant (0 if none).
- Switching variants does not mutate quantities of other variants.

Persistence details
-------------------

- Key: `bundle_builder_saved`.
- Schema: JSON stringification of `reviewData` (object with category arrays).
- UX: saving is explicit (user clicks "Save my system for later" which calls `saveReview()`).
- On initialization, the provider attempts to read and parse the saved snapshot; if present and valid, it becomes the initial `reviewData`.

Storage concerns & recommendations
----------------------------------

- Keep the saved snapshot minimal: store only ids, names, qty, price, and small metadata. Avoid embedding large base64 images.
- If you need cross-device persistence, swap `saveReview()` for an authenticated API POST and store only references (ids) locally.
- For larger payloads or better performance, use IndexedDB (e.g., via `idb-keyval`) instead of localStorage.

Utilities (what and why)
------------------------

- `parsePrice(value)` — tolerant parser for numeric and formatted currency strings; used before math to avoid NaN/precision issues.
- `toggleInList(list, item, qty)` — pure add/remove helper that normalizes the review item shape.
- `calculateTotals(reviewData)` — iterate all categories and sum `price * quantity` and `compareAtPrice * quantity` to derive `current` and `original` totals.

Performance notes
-----------------

- Current implementation uses arrays per category; complexity is O(n) for lookups. This is acceptable for small lists (expected), but if lists grow large, switch to Maps keyed by the composite id for O(1) lookups.
- Avoid synchronous heavy writes to localStorage on every keystroke — prefer explicit save or a debounced write.

Extension & migration strategy
----------------------------

- Schema migrations: implement a `migrateSavedReview(raw: any): ReviewData` function in `ReviewContext.loadInitial()` to convert older shapes to the current schema.
- Persistence adapter: extract persistence to `src/services/persistence.ts` with a small interface `{ save(obj), load() }` so you can swap localStorage for IndexedDB or a remote endpoint.

Debugging & troubleshooting
---------------------------

- Quick checks:
  - `localStorage.getItem('bundle_builder_saved')` to inspect the raw snapshot.
  - React DevTools: inspect `ReviewProvider` context and `reviewData` shape.
- Common issues:
  - Mismatch between `products.json` step ids and `ReviewData` keys — either align ids or map step ids to category keys before calling context APIs.

Decisions & tradeoffs (short)
-----------------------------

- Variant identity: uses a composite id (`productId::variantId`) to keep review items flat and uniquely addressable. Tradeoff: simple serialization and display vs O(n) lookups; switch to a Map if lists scale.
- Persistence: explicit user-initiated `saveReview()` to `localStorage` (key `bundle_builder_saved`) for predictable UX; tradeoff: no automatic cross-device sync. For cross-device support, add a backend sync or change persistence adapter.
- Data shape: review items store minimal metadata (id, name, price, qty) to keep saved payloads small. Tradeoff: some UI rehydration may require product lookups if metadata changes upstream.


