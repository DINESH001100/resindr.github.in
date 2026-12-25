# DEAR Resin

[Visit the shop](https://dear-resin.pages.dev/) · [Browse 19 designs](https://dear-resin.pages.dev/#shop) · [Try the stamp card](https://dear-resin.pages.dev/#rewards)

A mobile storefront for handmade gifts. Customers can choose an initial, date or phone model, check their subtotal and review an itemised WhatsApp message before sending it. The seller confirms availability, delivery and payment separately.

<p>
  <img src="images/p4.webp" width="30%" alt="Floral song keychain">
  <img src="images/p6.webp" width="30%" alt="Rose petal date frame">
  <img src="images/rose-name.webp" width="30%" alt="Personalised rose phone case">
</p>

## Try an order

Choose **Under ₹100**, personalise the Midnight Initial Keychain with a letter and set the quantity to two. The bag should show **₹98** before delivery. Reload the page to check that the bag persists. Select **Review enquiry** to see the draft without sending a message.

The bag stays in this browser. The Keepsake Club card is a preview and does not issue redeemable stamps.

## Find a file

| Task | Where to edit |
| --- | --- |
| Change prices, descriptions, product order, variants or bundles | [js/catalogue.js](js/catalogue.js) |
| Update the bag, product options or WhatsApp enquiry | [js/store.js](js/store.js) |
| Change sections, headings or the first featured image | [index.html](index.html) |
| Adjust typography, colours or responsive layouts | [css/store.css](css/store.css) |
| Edit the menu and featured product rotation | [js/navigation.js](js/navigation.js) |
| Update the stamp card preview | [js/rewards.js](js/rewards.js) |
| Adjust touch effects or seasonal animation | [js/effects.js](js/effects.js) and [js/snow.js](js/snow.js) |
| Find photographs, font files and font licences | [images](images/) and [fonts](fonts/) |

Keep existing product IDs stable. Saved bags and bundles refer to these IDs.

## Run locally

Clone this branch and start a local server with Python 3.

```sh
git clone --single-branch --branch dear-resin https://github.com/DINESH001100/resindr.github.in.git dear-resin
cd dear-resin
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [localhost on port 8000](http://127.0.0.1:8000/). The storefront uses HTML, CSS and JavaScript with no build step.

## Versions

This branch contains the organised source for DEAR Resin. The [main branch](https://github.com/DINESH001100/resindr.github.in/tree/main) preserves the earlier DR Resin catalogue. Cloudflare Pages hosts the live shop separately.
