# Flipkart Live Website Test Plan

## Document information

- **Target:** https://www.flipkart.com/
- **Project:** `ecommerce-playwright/`
- **Plan date:** December 18, 2026
- **Default execution:** Independent Chromium tests with a fresh browser context; Playwright Firefox where noted
- **Live-site observation:** Homepage and an `iphone` search results page were reachable and rendered representative search, category, sort/filter, login, cart, help center, and footer content.

## Scope

### In scope

- Homepage rendering and navigation
- Search entry, result relevance, empty/invalid searches, pagination, sorting, and filters
- Category navigation and breadcrumbs
- Product-detail navigation and visible product information
- Delivery PIN-code entry, exchange/offer controls, and product variant selection
- Cart add/update/remove flows
- Wishlist behavior where accessible
- Login modal validation and manual OTP boundaries
- Responsive behavior in desktop and mobile viewports
- Help Center navigation and footer/policy links
- Gift-card discovery without completing purchase
- Accessibility-oriented checks for names and keyboard navigation
- Basic live-site resilience and external navigation behavior

### Out of scope

- Completing purchases, payments, real OTP login, exchange confirmation, or gift-card checkout
- Creating or modifying real customer, seller, or B2B accounts
- Recording or exposing phone numbers, OTP values, payment details, address details, or auth state
- Load, penetration, destructive, or destructive-database testing

### Safety boundary

Every scenario must stop before irreversible or externally side-effecting actions. Test data must use disposable test accounts or synthetic values, and a human reviewer must intervene for OTP or payment steps. Cart, wishlist, and address data must be cleaned up when the test product or account is disposable. Do not write real credentials or OTP values into test source or fixtures.

## Shared assumptions

1. Fresh browser context with the Indian locale/timezone used by `playwright.config.ts` unless an scenario explicitly starts from cart, wishlist, or authenticated state.
2. Flipkart may rotate campaigns, featured categories, inventory, prices, review counts, login copy, and promotional banners. Assert stable structure and text patterns rather than exact product data.
3. Search, sort, and filter controls are observed to use dynamic, client-side or server-rendered updates. Wait for the URL or visible result heading to change rather than for `networkidle`.
4. Role/text locators are preferred. Example priority:
   - Search: `getByRole('searchbox')` if exposed, otherwise the visible search input in the header.
   - Primary actions: `getByRole('button', { name: /add to cart/i })`, `getByRole('button', { name: /buy now/i })`, `getByRole('link', { name: /cart/i })`.
   - Sort/filter: text-based role controls and scoped labels.
5. DOM structure may change; positional `.first()`/`.nth()` is acceptable only after semantic locators are exhausted.
6. Live availability, regional restrictions, and bot/interstitial responses can prevent execution. Document an assumption or skip with evidence rather than weakening assertions into unconditional success.

## Selector and environment observations

- The homepage visibly includes `Login`, `Cart`, category links such as `Mobiles`, `Electronics`, `Fashion`, `Home`, `Appliances`, `Toys, baby care`, and `Sports & fitness`, plus footer links for `Become a Seller`, `Advertise`, `Gift Cards`, and `Help Center`.
- The observed login dialog contains `Log in for the best experience`, a phone-number field with `+91`, an option `Use Email-ID`, and `Continue`.
- An observed `iphone` search page showed `Showing 1 – 24 of 428 results for "iphone"`, sort labels `Relevance`, `Popularity`, `Price -- Low to High`, `Price -- High to Low`, and `Newest First`, left-side filters such as `Brand`, `PRICE`, `Customer Ratings`, `Discount`, `Offers`, and `Availability`, and numbered pagination with `NEXT`.
- An observed search result includes product names with variant and storage details, ratings/reviews, original and selling prices, discount text, and offers such as exchange or bank offers.
- The empty cart page shows `Missing Cart items?`, `Login`, and `Continue Shopping` controls.
- The Help Center exposes issue categories and prompts for managing orders, help with GST changes, returns/refunds, payment/Flipkart Plus issues, and contacting sellers.

## Scenarios

### 1. Homepage loads with core navigation and commerce modules

**Assumptions:** Fresh context, no login/cart state.

**Steps:**
1. Navigate to `https://www.flipkart.com/`.
2. Verify the page title and current origin are Flipkart.
3. Assert the header search control, `Login`, `Cart`, and at least one visible category link are present.
4. Confirm the page has a primary navigation/category area and promotional content.
5. Scroll to the bottom and verify key footer links such as `Help Center`, `Gift Cards`, and `Become a Seller`.

**Success criteria:** No application crash or blank page; core header/category/footer controls are visible and usable.

**Failure conditions:** Wrong origin, missing usable search, missing header account/cart controls, or browser console/application errors that prevent core navigation.

### 2. Valid product search returns relevant results

**Assumptions:** Fresh context.

**Steps:**
1. Open the homepage.
2. Locate the header search control and enter `iphone`.
3. Submit using Enter or the visible search button.
4. Wait for the URL to include `search?q=iphone` or an equivalent encoded search parameter.
5. Verify a result summary containing `results for "iphone"` or a visible products heading.
6. Inspect at least three product cards and confirm each contains a product name and price.

**Success criteria:** Search submission updates the page and returns relevant iPhone/mobile products.

**Failure conditions:** Search form does not submit, result list is empty without explanation, or displayed products are unrelated to the query.

### 3. Invalid or no-match search handles an empty result set

**Assumptions:** Fresh context.

**Steps:**
1. Search for a synthetic string unlikely to represent inventory, for example `zzzz_no_such_flipkart_item_83741`.
2. Observe the results, suggestions, and page state.
3. Confirm no partial/random product inventory is presented as an exact match.
4. Verify an explanatory empty-state or a valid fallback/recommendation exists.

**Success criteria:** The site returns a clear no-results state, suggestions, or a safe fallback without crashing.

**Failure conditions:** Page hangs, unrelated products are represented as exact matches, or an uncaught UI error appears.

### 4. Search pagination and next-page continuity

**Assumptions:** Fresh context; `iphone` search has results.

**Steps:**
1. Run `iphone` search.
2. Record the first product title on page 1.
3. Activate the `NEXT` link or page-number `2`.
4. Wait for the URL or displayed page indicator to reflect page 2.
5. Verify a changed result set and at least one product card.
6. Use the previous page control or browser back and verify page 1 can be restored.

**Success criteria:** Page navigation updates results and preserves search context.

**Failure conditions:** Repeated page 1 content, lost query, broken pagination, or blank infinite loading.

### 5. Sort search results by price

**Assumptions:** Fresh context; search results expose price sorting.

**Steps:**
1. Search for `iphone`.
2. Select `Price -- Low to High`.
3. Wait for visible sorting state or URL change.
4. Read the visible selling prices for several products.
5. Select `Price -- High to Low` and repeat verification.

**Success criteria:** Result order is consistently ascending or descending, accounting for sold-out products or advertisement cards.

**Failure conditions:** Selected sort has no effect, order is reversed incorrectly, or current sort state is unclear.

### 6. Apply brand and price filters and clear them

**Assumptions:** Fresh context.

**Steps:**
1. Search for `iphone`.
2. Open or select the `Apple` brand filter.
3. Verify the filter state is visibly selected and displayed results remain Apple products.
4. Apply a valid price range or one available minimum/maximum field.
5. Verify the result summary updates or cards conform to the selected constraints.
6. Clear filters using the visible clear/remove control and verify the result set expands.

**Success criteria:** Filters combine predictably, URL/UI state is consistent, and clearing restores broader results.

**Failure conditions:** Filter cannot be toggled, conflicting state appears, or clearing one filter unexpectedly resets unrelated state.

### 7. Category navigation and breadcrumb integrity

**Assumptions:** Fresh context.

**Steps:**
1. From the homepage select `Mobiles` or a visible category for a stable locale.
2. Verify the URL/category heading changes to the selected category.
3. Open `Mobiles & Accessories` or `Mobiles` if breadcrumb links are available.
4. Verify navigating via a breadcrumb returns to the intended category page.

**Success criteria:** Category and breadcrumb navigation keep category context and do not redirect to an unrelated area.

**Failure conditions:** Broken category link, missing heading/breadcrumb, or navigation loop.

### 8. Product detail page exposes consistent commerce information

**Assumptions:** Fresh context; use the first stable in-stock product on search results.

**Steps:**
1. Open a product from a valid search result by semantic product link/name.
2. Verify product title, price, and at least one section for offers/ratings/delivery/specifications.
3. If a gallery exists, exercise one visible thumbnail or image control and verify the gallery state changes.
4. Record and assert consistency between product title/variant on the listing and detail page.
5. Avoid selecting `Buy Now` or initiating checkout.

**Success criteria:** Listing opens the intended product; title, price, images, and key commerce sections render consistently.

**Failure conditions:** Wrong product, missing essential details, page 404, or controls that do not update.

### 9. Delivery PIN-code validation

**Assumptions:** Fresh context; use a product detail page.

**Steps:**
1. Locate the delivery/PIN-code entry area.
2. Enter a clearly invalid PIN-code such as `000000` or a non-numeric value.
3. Submit/check availability.
4. Verify the UI shows a validation or unavailable-message.
5. If test policy allows, enter a synthetic valid-format PIN-code and verify the result or explicit external postcode lookup behavior.

**Success criteria:** Invalid input is rejected or explained; valid-format input produces availability or an informative result.

**Failure conditions:** No validation, application exception, or misleading success for an invalid PIN-code.

### 10. Add a safe product to cart and manage quantity

**Assumptions:** Fresh context; use a low-cost, readily available, non-subscription product if possible. Clean up afterward.

**Steps:**
1. Open an eligible product detail page.
2. Select a visible variant only if needed and supported.
3. Activate `Add to cart`.
4. Confirm navigation to cart or a visible cart update.
5. Open the Cart and verify the selected product title, quantity, and price summary.
6. Change quantity if a visible control is available and verify the item count and price summary update.
7. Remove the test item and confirm it disappears and the empty state or another cart item remains.

**Success criteria:** Add, quantity update, cart summary, and remove behavior are consistent and reversible.

**Failure conditions:** Wrong product added, stale quantity/price, remove failure, or login wall unexpectedly blocking a guest cart.

### 11. Empty cart and continue-shopping behavior

**Assumptions:** Fresh context with no cart items.

**Steps:**
1. Open Cart directly.
2. Verify the empty-cart state and `Continue Shopping` action.
3. Activate `Continue Shopping`.
4. Verify navigation to homepage or shopping page.
5. Open `Login` from the empty cart if present and close the dialog without entering credentials.

**Success criteria:** Empty-cart state is clear and continue-shopping/login links work without real account actions.

**Failure conditions:** Dead continue-shopping control, incorrect empty state, or login modal cannot be closed.

### 12. Login modal validation and OTP boundary

**Assumptions:** Fresh context. Never enter real credentials or OTP values.

**Steps:**
1. Activate `Login` from the header.
2. Verify the login dialog and phone/email options.
3. Submit an empty phone field and verify required-field validation.
4. Enter a clearly invalid phone value, for example `123`, and verify format validation or a rejection.
5. Optionally inspect `Use Email-ID` behavior and return to the phone option.
6. Close the modal. Stop before Continue if valid-format data would trigger an OTP or external identity flow.

**Success criteria:** Validation is clear, dialog is keyboard-dismissible, and no credentials are transmitted or stored by the test.

**Failure conditions:** Continue permits invalid input without explanation, modal traps the user, or real login state is inadvertently created.

### 13. Wishlist open/add/remove behavior

**Assumptions:** Fresh context or a controlled test account. Prefer a guest-safe UI check if login is required.

**Steps:**
1. Open a stable product detail page.
2. Locate the wishlist/save control.
3. If the UI redirects to login, stop and mark login as a manual-auth boundary.
4. If guest or controlled-account state is available, toggle the item into and out of wishlist.
5. Verify an icon state or wishlist count changes and no duplicate entry remains after toggle.

**Success criteria:** Wishlist state changes consistently and reversible cleanup succeeds.

**Failure conditions:** Wishlist opens unrelated account state, state does not persist between visible navigation steps, or cleanup cannot be completed.

### 14. Help Center navigation and issue filtering

**Assumptions:** Fresh context.

**Steps:**
1. Open `Help Center` from the footer/header.
2. Verify the Help Center heading or primary issue cards are visible.
3. Select a safe topic such as `Returns & Refunds` or `Payment`.
4. Verify the content or support choices update to the selected topic.
5. Use browser Back and verify the Help Center remains accessible.

**Success criteria:** Topic navigation updates content and no account or live-support action is initiated.

**Failure conditions:** Broken topic link, blank page, or support chat opened unexpectedly and obstructed testing.

### 15. Gift Card discovery is safe and read-only

**Assumptions:** Fresh context.

**Steps:**
1. Open `Gift Cards` from the footer.
2. Verify the Gift Card page or list of gift-card categories is visible.
3. Open one informational or digital gift-card item if available.
4. Verify its title, categories, and purchase-entry behavior.
5. Stop before entering recipient, payment, or purchase details.

**Success criteria:** Gift-card catalog loads and information is readable; no transaction is initiated.

**Failure criteria:** Broken link, unexpected purchase form submission, or hidden irreversible action.

### 16. Checkout boundary is not entered

**Assumptions:** Cart contains a test item or a controlled low-cost product.

**Steps:**
1. Navigate to cart.
2. Locate `Place Order` or the visible checkout action.
3. Verify it is present and points to a login/address/check-out flow.
4. Do not click `Place Order`, add a real address, choose a real payment method, or confirm a purchase.
5. Record that a human/controlled environment must execute the next step.

**Success criteria:** The test stops before payment/address submission and does not create an order.

**Failure conditions:** Test accidentally initiates an order, enters payment data, or does not expose a clear checkout boundary.

### 17. Header and menu keyboard/accessibility smoke check

**Assumptions:** Fresh desktop context.

**Steps:**
1. Start on the homepage.
2. Tab through the search, login, cart, category, and footer controls.
3. Verify focused elements have a visible focus indication.
4. Open and close the login dialog using keyboard actions.
5. Ensure a meaningful accessible name is exposed for search, login, cart, and primary navigation controls.

**Success criteria:** Core controls are reachable and operable with keyboard without losing focus unexpectedly.

**Failure conditions:** Keyboard trap, invisible focus, unlabeled control, or dialog cannot be dismissed.

### 18. Mobile and tablet responsive smoke tests

**Assumptions:** Fresh contexts at representative desktop, tablet, and phone viewports.

**Steps:**
1. Run a homepage render at 1280px, 768px, and 390px widths.
2. Verify the header search/control group adapts and no critical action is overlapped or cut off.
3. Open `iphone` search and verify cards, sort/filter controls, and pagination remain usable.
4. Open one product and verify variant, price, and cart actions are visible without horizontal page overflow.
5. Open empty cart and Help Center and verify core controls remain reachable.

**Success criteria:** No horizontal page overflow, inaccessible primary action, or overlap that prevents shopping navigation.

**Failure conditions:** Critical controls cannot be reached, product cards render off-screen, or layout causes mis-clicking.

### 19. Live campaign and interstitial resilience

**Assumptions:** Live production is subject to campaigns, regional interstitials, and anti-bot controls.

**Steps:**
1. Start each scenario with a new context.
2. Capture the final URL and visible heading when unexpected overlay, consent dialog, interstitial, or anti-bot page appears.
3. Verify whether the expected commerce control is blocked and retry once in a fresh browser context.
4. If the blockage persists, mark it as an environment limitation rather than a product failure.

**Success criteria:** Tests identify a reproducible application defect versus a live-site/environment block.

**Failure conditions:** Hard waits without visible state, repeated attempts that expose secrets, or false failure conclusions against bot/interstitial pages.

## Recommended execution grouping

1. **High priority, Chromium:** Homepage, valid/invalid search, pagination, sorting, filters, category navigation, product detail, cart add/remove, and empty cart.
2. **Safety/high-risk:** Login modal validation, OTP boundary, wishlist with auth boundary, and checkout boundary.
3. **Secondary:** Help Center, gift cards, PIN-code validation, accessibility, and responsive layouts.
4. **Environment validation:** Interstitial/bot checks and live campaign resilience.

## Test data and cleanup

- Use synthetic search terms and non-secret invalid values.
- If an account is required, use only a dedicated disposable test account supplied by the QA environment.
- Do not store auth.json or other session state in source control. Existing `auth.json` must remain untouched and sensitive.
- Remove test cart/wishlist items after execution when supported.
- Never perform an order, payment, OTP submission, real address entry, or gift-card redemption.

## Reporting

For every failure, capture:

- Scenario name and browser/project
- Final URL (remove sensitive query parameters if present)
- Visible error or empty state
- Relevant Playwright assertion output
- Minimal screenshot only when it adds diagnostic value
- Whether failure is a live-content change, regional/campaign variation, bot/interstitial, or application defect

## Live-site assumptions to verify during implementation

- The exact mobile/category labels and login dialog may vary by campaign or locale.
- Search input and search button semantic roles may differ between desktop and mobile CSS breakpoints.
- The exact `Add to Cart` availability depends on stock, seller, region, and product type.
- Delivery PIN-code controls can vary or require login.
- Wishlist may require authentication and must remain a manual/controlled-account boundary.
- The search sort/filter DOM and URL parameters may change without affecting visible behavior.
