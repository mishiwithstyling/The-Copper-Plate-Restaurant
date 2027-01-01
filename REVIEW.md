# Code Review – Task 9

## 1. HTML Formatting and Comments

**Where:** `index.html` and `book.html`

**Before:** Some HTML sections had inconsistent indentation and comment formatting, which made the code less organized.

**After:** Improved indentation and made the comments more consistent to improve readability. The existing HTML structure, IDs, and class names were preserved.

**Reason:** This makes the HTML easier to read and maintain without affecting the website's functionality.

## 2. Unused CSS Selectors

**Where:** `style.css` – Responsive media queries

**Before:** Unused `.form-card` selectors were present in responsive CSS sections.

**After:** Removed the unused selectors.

**Reason:** Removing unnecessary CSS keeps the stylesheet cleaner and easier to maintain.

## 3. Duplicate CSS Declarations

**Where:** `style.css` – Responsive media queries

**Before:** The `.submit-btn` width was declared again at the 768px breakpoint, even though it was already set to `100%` in the main CSS. The filter button also had a repeated font-size declaration at the 480px breakpoint.

**After:** Removed these redundant declarations while keeping the necessary responsive padding.

**Reason:** This avoids unnecessary repetition and keeps CSS organized.

## 4. Reusable CSS Variables

**Where:** `style.css` – Root variables and form controls

**Before:** Some form and control font-size declarations used repeated literal values.

**After:** Used the reusable `--form-control-size` variable for appropriate form controls and filter buttons.

**Reason:** Reusable variables make future styling updates easier and maintain consistency.

## 5. Repeated JavaScript Logic

**Where:** `script.js` – Navigation menu

**Before:** The navigation menu closing logic was repeated in different event handlers.

**After:** Created a reusable `closeNavigationMenu()` function and called it where needed.

**Reason:** This reduces repeated code and makes the navigation logic easier to maintain.

## 6. Repeated Success Message Logic

**Where:** `script.js` – Booking form

**Before:** The logic for clearing the booking success message was repeated.

**After:** Created a reusable `clearSuccessMessage()` function. Also stored the converted guest number in a `guestCount` variable instead of converting it repeatedly.

**Reason:** This improves code readability and avoids unnecessary repetition.

## Final Testing After Refactoring

After completing the cleanup, I checked the website again to make sure its original appearance and functionality remained unchanged.

- Checked the navigation menu and its open/close functionality.
- Checked all menu filters.
- Tested booking form validation.
- Checked inline error messages and the success message.
- Checked the booking form reset functionality.
- Checked the website layout on desktop and mobile screen sizes.
- Confirmed that the existing HTML structure, IDs, and class names remained intact.

**Conclusion:** The code cleanup improved readability, reduced unnecessary CSS and JavaScript repetition, and made the code easier to maintain. The website's original appearance and functionality were preserved.