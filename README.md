# Moon Café

A single-page website for a coffee shop, built with plain HTML, CSS and JavaScript. No framework and no build step: open `index.html` and it runs.

Live: https://madm4703-stack.github.io/cafee_moon_site/

![Moon Café home page](screenshot.jpg)

## What it does

- Menu with six items (espresso, latte, cappuccino, chocolate cake, cheesecake, croissant), each with a price and an "add to cart" button
- Search box that filters the menu cards while you type
- Cart sidebar with the running total, kept in `localStorage` so it survives a refresh
- Checkout modal with a name and address form
- Table reservation form
- Light and dark theme toggle, mobile nav, back-to-top button, page loader
- Gallery, reviews, newsletter box and contact section
- `admin.html` plus `js/admin.js`: a small local admin page that adds products to `localStorage` and lists them

## Stack

- HTML, CSS and vanilla JavaScript
- Font Awesome and Google Fonts from a CDN
- No dependencies, no build step

## What is not real yet

The cart, checkout, reservation and newsletter forms only run in the browser. Submitting the checkout form shows an `alert()`, clears the cart and sends nothing anywhere. No payment is taken.

The admin page writes products to `localStorage`, so a product added there shows up only in that one browser and does not reach the menu on the home page.

The stats (5000+ customers, 120+ menu items, 10+ years), the three reviews, and the `$` prices are placeholder content.

## What I would improve

- Send the checkout and reservation forms somewhere real, with server-side validation
- Read the menu from a data source so the admin page can add actual products
- Replace the stock photos and placeholder reviews with real ones
- Split `style.css` into sections and drop the rules nothing uses
- Replace the `alert()` calls and inline `onclick` handlers with proper UI states
- Accessibility pass: form labels, focus styles, alt text on the gallery images
