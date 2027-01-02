# IBI eCommerce Marketplace — changelog

## v20.54

v20.54 — 🔗 Product name in the link (Founder 2 Jan 2027: "instead of #product-1 in the link, I should get as Therali Leaves"). The address of an open product is /#Therali-Leaves instead of /#product-1, for every product; products that share a name get colour, age or size added. Named links open the right product on a fresh visit; older #product-1 and #product-PROD-… links still open. Browser Back now steps out of product pages properly. Share button, /p/ pages, Google and Meta feeds are unchanged. Backend unchanged.

## v20.47

v20.47 — 🍃 Leaves heading and jewellery order (Founder 5 Dec 2026). The Fresh Leaves heading is now Leaves; Biriyani leaves show there and also under Grocery & Food (counted once). Fashion Jewellery shows Hydro Crystal bead chains first, then other Hydro Crystal pieces, then Invisible Chains.

## v20.46

v20.46 — ✓ BIS on aluminium and Fresh Leaves group (Founder 5 Dec 2026). Aluminium made by C P M Metals shows BIS Certified premium quality with its licence number, and fresh leaves have their own Fresh Leaves group again. /p/ pages and Google and Meta feeds are unchanged. Backend unchanged.

## v20.45

v20.45 — 🪴 Plants department (Founder 5 Dec 2026: "Live Plants - use separate category"). Live plants now have their own department, Plants, Seeds and Bulbs, filed the way Amazon.in files them. Backend unchanged.

## v20.44

v20.44 — ✅ Bulk Upload status (Founder 5 Dec 2026: "Why showing IBI Pending Review ?"). Bulk Upload shows the real result of each row: an approved listing says Live on the site, not pending review. Backend unchanged.

## v20.43

v20.43 — 🗂️ Product groups (Founder 5 Dec 2026). Product groups tidied: Pattu Pavadai Chattai are under Clothing & Fashion, all spices and foods are together under Grocery & Food, towels, pillow covers and floor mats are under Home Furnishing & Linen, and pooja items are together. The pre-rendered grid builder uses the same groups. Backend unchanged.

## v20.40

v20.40 — 📈 Google Ads purchase tracking (Founder 30 Nov 2026: "Yes, add tag"). Google tag AW-10874268135 on the storefront and on every /p/ page (build-catalogue.js PAGE_TEMPLATE 7, the 30-min snapshot rewrites the pages). Conversion action "Marketplace Purchase" (send_to AW-10874268135/tQKnCI3NwMIdEOfToMEo, Purchase goal, primary, every, value = order total INR, transaction_id = order id) fires in ibiRzpDone right after the Meta Pixel Purchase, i.e. only after Razorpay verification. Enhanced conversions OFF (no customer data). Privacy Policy section 4 names Google Ads. Frontend only; backend stays v20.38.

## v20.39

v20.39 — 🌐 IBI Sites listed on the Software page (Founder 30 Nov 2026: "i want it to be added to our Company website IBI eCommerce Marketplace for sale"). New dp-card before the Bill Manager card: icon, og-banner, 114 templates incl. the 10 new publishing templates (IBI Apps v1.26.0), ₹499 once in India / $19 worldwide lifetime (Founder: "Ok. Keep that."), links to apps…/sites/app/ and /sites/.

## v20.38

v20.38 — 📦 Clay curry pots and clay kadhai back to real stock. Founder: "Stock Available. Sort the issue". The stock sync matches listings to Stock app rows by title; three matched wrong: 9 inch curry pot WITH handle (336436) and the no-handle curry pot (387564) both took the empty "Clay Curry Pot with Lid, 24x24x15 cm" row (0; real 7 and 20), and the clay kadhai (383592) took the ALUMINIUM kadhai's 16 (real 24). Backend v20.38 (Apps Script Version 123) adds `STOCK_SYNC_PINS`: product id -> exact Stock app row id, which wins over the title match. Offline test: only these 3 change. Live 11:17 AM: 7 / 20 / 24.

## v20.37

v20.37 — 📦 Thulasi Mani Maalai back in stock. The two Thulasi listings (48 options + 5 sets) sit in Jewellery › Chains, so the stock sync asked the fashion jewellery register, found no row, and set all 53 options to 0 (STOCK_SYNC_ZERO_UNMATCHED). Their stock lives in the Stock Availability app (exact rows per option). `_fjIsJewellery` now sends titles with Thulasi / Tulasi / Tulsi to the Stock app (`FJ_STOCKAPP_TITLE_RE`). Backend v20.37.

## v20.36

v20.36 — 🔐 A Seller Central tab signed in before v20.35 (plain PIN in sessionStorage) swaps the PIN for a session token on its first renewal, kept on the device, so nobody has to sign in again and the PIN leaves the browser. Frontend only; backend stays v20.35 (Apps Script Version 121).

## v20.35

v20.35 — 🔐 Seller Central stays signed in all day, like Amazon Seller Central. Cause of the sign-outs: the sign-in was kept only in the tab (sessionStorage), so every new tab and every closed tab meant signing in again, and the plain PIN sat in that tab. Now the backend hands out a signed session token (HMAC-SHA256, secret in Script Property SELLER_SESSION_SECRET); the page keeps the token (never the PIN), shares it across tabs with Keep me signed in (ticked by default), and renews it every 30 minutes while in use. Ends on Sign Out, 48 h unused, 14 days after the PIN was typed, or a PIN change. Change PIN still needs the current PIN typed. Backups no longer carry the sign-in. Backend v20.35.

## v20.34

v20.34 — 📦 Stock match fix: a product with no BIS mark takes its own stock figure from the Stock app (the 29x29 Non BIS food strainer was matched to the BIS 27x27 stock). Backend v20.34, Apps Script Version 120.

## v20.31

v20.31 — 🍽️ IBI Hospitality Industry PoS is renamed IBI Hotel Software on the Software page, with the new prices: first 3 months free, then ₹99 a month by Auto-Pay, ₹549 for 6 months, ₹999 for a year (Lifetime plan removed).

## v20.30

v20.30 — ⭐ One link for customer reviews: indiabusinessinternational.online/#review opens Track My Order directly, so a customer with a delivered order can enter the order ID and mobile number and rate it.

## v20.29

v20.29 — 🖼️ Photo descriptions (alt text) on cards, product pages, quick view and cart use the same clean wording as the titles.

## v20.28

v20.28 — 🎬 Watch and Shop video titles, the breadcrumb and the cart use the same clean wording as the product pages (no BIS certified claim, no Mars Polo).

## v20.27

v20.27 — 🛡️ HONEST LISTINGS FOR GOOGLE. No more struck-through MRP or percent-off on cards, product pages and the feeds: you see the price you pay. The home page says eCommerce from India (physical goods ship in India only) and its description names Razorpay, not Zoho. Polo T-shirts no longer carry the name of another company, clothing titles no longer show the parcel size and weight, BIS certified claims are off until a licence number is shown, highlights are no longer cut mid-sentence, and the Returns Policy lists only the returns Google Merchant Center holds.

## v20.26

🛍️💼📚 THREE PAGES: PRODUCTS, SOFTWARE AND EBOOKS. The home page now shows physical products only. All 17 IBI software apps moved to their own page, /software/, and our Kindle eBooks have a page of their own, /ebooks/, with Buy on Amazon buttons. A tab bar under the header moves between the three pages. On the Software and eBooks pages prices show in rupees to visitors in India and in US dollars to visitors from other countries, with a switch to change it.

## v20.25
- ✅ Authenticity wording: the product page no longer says 100% authentic; the genuine-product answer states the facts (registered sellers whose details are checked, products sold new, 7-day return if the item differs from its listing). Backend label only.

## v20.24
- 🏷️ Honest discounts: a product with several packs or sizes shows the price and MRP of its lowest-priced option on cards, the photo badge, the /p pages, the home grid and the Meta feed (it used to pair the lowest price with the highest MRP). Returns lines match the Returns Policy (7 days for damaged, defective or wrong items); the quick-view box no longer says delivery tomorrow. Google feed carries return_policy_label clothing-footwear on wearable clothing. Backend label only.

## v20.23
- ℹ️ About Us page rewritten. Backend label only.

## v20.22
- 💲 Bulk Price fix: bulkUpdatePrices clears the storefront product cache again after its writes (backend Version 111), so new prices show at once; the preview now says what to check before Apply.

## v20.21
- 💲 Bulk Price Update tab in Seller Central: download the price sheet (every listing and size/colour row with live price and MRP), fill New price, upload, preview old to new with rises above 40% and mistakes marked, Apply. New backend action bulkUpdatePrices changes only price and MRP, all or nothing per listing, backup row first.

## v20.20
- 📈 Meta Pixel 1032825588961100 on the storefront and all /p/ pages (PAGE_TEMPLATE 4): PageView, ViewContent, AddToCart, Purchase after Razorpay verification only. No customer data passed. Privacy Policy sections 3 and 4 updated.

## v20.19
- 📍 About Us page states the address move from Thiruporur, Chennai to Kanyakumari.

## v20.18
- 🏢 About Us and Contact Us pages, linked from the storefront footer, product pages and policy pages.

## v20.17
- 🚀 Ship with Shiprocket in Seller Central Orders, IBI own orders only: real rates cheapest first, wallet balance, package size and weight, two-step confirm, AWB, courier label and WhatsApp link. A failed AWB can be retried without a second Shiprocket order.
- ✏️ Correct courier on shipped and delivered orders. The buyer gets no second email.

## v20.16
- 🚚 ST Courier added to the carrier list in Confirm shipment. Its tracking link is filled automatically when the link box is left empty.

## v20.15
- 🏷️ Separate print-outs too: Shipping Label only and Tax Invoice only, besides the one-sheet Label + Tax Invoice. Three buttons in Seller Central Orders and the same three choices on the print page. Print and Download PDF work for each.

## v20.14
- 🧾 Label and Tax Invoice on one A4 sheet, Amazon style: label top left, Tax Invoice top right, cut lines. PAN, GSTIN, HSN, CGST + SGST or IGST, amount in words. Large, neat To Address. Print and Download PDF buttons. No more made-up SUR, 1 kg, STD or TN29 boxes. New backend action invoiceInfo.

## v20.13
- 💻 A SLIM TOP BAR ON LAPTOPS. When you scroll down, the date strip and the department row now move away and only one slim bar stays at the top: the logo, the search box, account, orders and the cart. It is about 64px instead of 217px, so you see much more of the shop. Back at the top, the full header returns. Phones are unchanged.

## v20.12
- 📱 PRODUCT PAGE TEXT NO LONGER TOUCHES THE PHONE EDGE. On phones and tablets the product name, price, options and description now keep a small gap from the screen edge, like the photo above them. The round help and WhatsApp buttons are a little smaller, and the page ends with extra room so the last lines can scroll clear of the floating buttons.

## v20.11
- 📱 THE WHOLE PHONE SCREEN SCROLLS. On phones the top bar no longer stays stuck to the top, where it took about half of the screen and left only the lower half to scroll. It is also one compact row now: the badge, the sound button, a smaller logo and the cart, menu and share icons, with the search box on its own row below.

## v20.10
- ⌨️ ESC CLOSES THE CART AND THE PRODUCT PAGE. On a laptop the Esc key now closes the open cart drawer, then the product page, the same as the Back button and the close buttons do.

## v20.9
- 🎨 A NEW LOOK FOR THE WHOLE SHOP. Sea Blue and black with a colour for every department: a short hero with the department tiles, the six-colour IBI stripe and the dot pattern from the IBI logo, cleaner product cards with the discount on the photo, two products per row on phones and six on laptops, bigger 16px text, and the same look on the product pages and on every policy page (with a contents list on laptops). Prices, checkout, Razorpay and the order flow are unchanged.

## v20.8
- 🧾 SELLER FEES AS AMAZON CHARGES THEM (Seller Agreement v1.2). Sellers pay a 5% commission, a closing fee per order (₹10 up to ₹500, ₹20 up to ₹1,000, ₹40 above) that covers payment collection, the courier charge only when IBI ships the parcel for them, and 18% GST on every fee. Settlement statements, the order card, earnings and the new-order email show each fee. Existing sellers move to these fees for orders placed from 1 December 2026; earlier orders keep 5% plus GST on the commission. iINTELLIGENCEi is the own brand of India Business International, not a seller, so its items carry no commission, fees or payout. Shoppers pay exactly the same as before.

## v20.7
- 📜 LEGAL PAGES UPDATED. Returns are now shown as 7 days from delivery everywhere in the shop, the same as the Returns Policy. The Privacy Policy is brought up to date (Razorpay, couriers, reviews, your rights, adults only, record keeping). A new Terms of Use page is in the footer, and the Grievance Officer is named on every customer policy page. Disputes go to the courts of Kanyakumari District (Seller Agreement v1.1).

## v20.6
- 🔒 PAYMENT DETAILS CORRECTED. The Product Details table on every product page now lists UPI, credit or debit card and net banking via Razorpay, 100% prepaid. WhatsApp Pay is no longer listed, because payments are taken only through Razorpay.

## v20.5
- 🔒 PAYMENT WORDING MATCHES CHECKOUT. The product page now says payments are secured by Razorpay (UPI, cards, net banking) instead of Google Pay, and the order window says you fill in your delivery details and pay securely with Razorpay, or order on WhatsApp, instead of waiting for a payment link.

## v20.4
- Admin Cancel also cancels every seller part and sets the payout to Cancelled (unless already Paid); cancelled orders leave the admin totals and seller earnings; no Pay or Ship button on them; typed statuses matched in any capitals, unknown refused.

## v20.3
- Razorpay hardening: every item and combination is charged its own listed price, unknown items are refused; the buyer gets the payment-received email from the server.

## v20.2
- 🚚 COURIER SHIPPING WITH SHIPROCKET AND DELHIVERY. In the admin page every order now has a Ship button: it reads the package size and weight from the listing, shows every Shiprocket courier next to Delhivery direct, cheapest first, and books the chosen one only after a second confirm. The label PDF opens at once, the buyer gets the tracking link by email, and a WhatsApp button sends it too. Every hour the shop asks the courier for news, so orders move to Shipped, Delivered or Returned by themselves, and Track My Order shows the latest courier status. A courier number typed by hand also sends the tracking link. Backend v20.2 (Apps Script Version 92) with hourly trigger courierSyncAll; carrier keys in Script Properties (SHIPROCKET_EMAIL / SHIPROCKET_PASSWORD, DELHIVERY_TOKEN / DELHIVERY_PICKUP_NAME).

## v20.1
- 🔒 PAY WITH RAZORPAY, CLEARLY. Checkout now has one online payment: the orange Pay securely with Razorpay button, with the Razorpay mark and UPI, GPay, PhonePe, Paytm, cards, net banking and wallet shown under it. The Zoho payment link and the UPI QR with I have paid by UPI are gone. Order via WhatsApp stays as the other way to order. A tap before the shop has reached Razorpay now waits for it instead of failing.

## v20.0
- 💳 RAZORPAY CHECKOUT + GOOGLE SHOPPING FEED. Pay by UPI, card, net banking or wallet in one secure Razorpay window: the Apps Script backend prices the cart, creates the Razorpay order and verifies the payment signature before the order is saved as Paid (webhook and re-check backstops). It switches on by itself once the keys are added; until then checkout shows Zoho, the UPI QR and WhatsApp exactly as before. New Google Merchant Center feed (google-merchant-feed.xml, 185 items from 96 products, refreshed with every catalogue snapshot), new Shipping and Returns policy pages, product pages link them and preselect a variation from ?v=. Admin orders show Paid online.

## v19.35
- Edge to edge on every screen (Founder, 27 Oct 2026: make all the apps edge to edge on laptop too): the 1400/1500px centred column and the 16px outer gutter are gone at all widths. Header, department bar, banner, sections, footer, product page and Watch page run full width; section content keeps a 10px side inset (header bars 8-10px); the announcement bar and product-page panels are full-bleed (no side border or radius); html/body overflow-x: clip. Wide screens show more product tiles per row. Phone rules (v19.31) unchanged. Service-worker cache v19-35.

## v19.34
- Share this app: a round Share button (ibi-share.js, IBI Share v1.0) at the end of the header actions shares the shop link to WhatsApp, Facebook, X, Telegram, Email, Copy link or More apps (Founder, 27 Oct 2026: all web apps should have a sharing link too). Precached in sw.js.
- WhatsApp link preview: og:image and twitter:image now point at og-banner.jpg (1200x630, under 300 KB) with og:image:type image/jpeg, og:image:secure_url, and og:site_name India Business International; og:url ends with a slash. og-banner.png is kept.

## v19.33
- 📷 IBI SCANNERC JOINS THE DIGITAL PRODUCTS SHELF. Scan documents, books and ID cards with your phone: auto edges, crop that snaps to the paper, bright Magic colour, crisp text, PDF in one tap. Free scanning; Pro $2.99 a month (₹149 in India). A yearly ScannerC or PDF ToolKit plan now includes the other app free for the same year.

## v19.32
- Seller Agreement on phones: the fee and returns tables scroll sideways inside their card instead of being cut off at the screen edge.

## v19.31
- Phones edge to edge (CEO rule, 11 Oct 2026): up to 640px the storefront, product page, cart, checkout, Track My Order, Seller Central sign-in, Ask IBI and the Seller Agreement / Privacy Policy pages have no outer gutter, full-bleed cards and panels with 10px inner sides, and the page never scrolls sideways. Tablets and desktop unchanged.

## v19.30
- IBI Palmistry card on the Digital Products shelf (after the PDF ToolKit): Start free → apps.indiabusinessinternational.online/palmistry/app/, $9.99 / ₹399 a month, $29.99 / ₹2,999 a year (IBI Apps v1.17.0). Service-worker cache → v19-30.

> Generated from `window.IBI_VERSION_NOTE` in `index.html`. The page keeps only the 12 most recent entries (they render as the version badge tooltip); everything else lives here.

## v19.26

Seller Central package-size auto-fill now asks the Order Processing app for box sizes only (action pkgDims), never buyer details

## v19.25

🎬 WATCH SIX MORE IBI APPS BEFORE YOU TRY THEM, IN 14 LANGUAGES. The Document Vault, Subscription & Bill Manager, Memories & Media Archive, Learning & Skill Gap Tracker, Executive Development Tracker and eCommerce Operations cards now carry a two-minute narrated demo with a language picker — English, Spanish, French, German, Italian, Portuguese, Dutch, Polish, Arabic, Japanese, Chinese, Korean, Indonesian and Turkish — that starts on the language of the visitor's browser. The same videos play on each app's page and inside its help assistant.

## v19.24

🍽️ THE HOSPITALITY PoS YEARLY PLAN IS NOW ₹1,599. Twelve months of IBI Hospitality Industry PoS now cost ₹1,599 — about ₹133 a month, the cheapest way to run it, below the six-month plan at ₹158 a month. The first month stays free and the monthly plan stays at ₹199.

## v19.23

💲 SOFTWARE PRICES RESET TO THE MARKET MINIMUM. Every IBI software product on the Digital Products shelf now costs the cheapest price its comparable competitors charge (checked 4 Oct 2026): GST Report Generator ₹199 a report, Finance Tracker $1.99, BG Remover from $5.99, Invoice Separator $7.49, Document Vault $3.99, Bill Manager $3.99, Memories $2.49, Skill Tracker $23.99, Executive Tracker $4.99, eCommerce Operations from $19, Amazon A+ Content $19.99, Listings Master from ₹1,499, Hospitality PoS ₹199 and VideoEditorC Pro ₹399 — rupee prices in India, yearly plans to match.

## v19.22

🧩 IBI AMAZON A+ CONTENT JOINS THE DIGITAL PRODUCTS SHELF. Amazon sellers on any marketplace turn product facts and photos into a complete Premium A+ page: AI writes every module, banners, mobile crops and image cards are built in the browser, and a copy-ready kit checks every field against Amazon limits. Free with 5 AI writing runs a month; Pro $2.99 or Rs 149 a month, $24.99 or Rs 1,199 a year.

## v19.21

🚀 FOUR AI-ERA APPS JOIN THE DIGITAL PRODUCTS SHELF. IBI Memories & Media Archive (photos, videos and voice notes organised by people, events and places, media in the customer's own Google Drive), IBI Learning & Skill Gap Tracker (paste a job description, see the gap, follow a plan, prove each skill with a quiz), IBI Executive Development Tracker (goals, KPIs, habits, decision journal, 360° feedback, AI coach and growth reports for business owners and leaders) and IBI eCommerce Operations (orders, stock, shipping, returns, messages and channel profit from marketplace CSV exports). All four sell worldwide in US dollars with rupee prices in India and a Free plan each.

## v19.20

🧾 A SUBSCRIPTION AND BILL MANAGER JOINS THE DIGITAL PRODUCTS SHELF. IBI Subscription & Bill Manager puts every subscription, recurring bill and contract renewal in one list, shows the cost a month and a year, reminds before each renewal, and points at the money leaking — price increases, duplicate services, unused subscriptions — with the saving beside each. No bank connection; the list stays on the customer\'s device. Free for 10 subscriptions, then $2.99 a month or $24.99 a year (₹149 / ₹1,199 in India). Nine IBI products on the shelf.

## v19.19

🔐 A PERSONAL DOCUMENT VAULT JOINS THE DIGITAL PRODUCTS SHELF. IBI Document Vault keeps passports, insurance policies, warranties, property papers, certificates and receipts encrypted on the customer\'s own device, backed up to their own Google Drive, with renewal reminders and plain-English search — IBI never sees a document. Free for 25 documents, then $2.99 a month or $24.99 a year (₹149 / ₹1,199 in India), for individuals, families and expatriates in the US, UK, Canada, Australia, the UAE and worldwide. The shelf now holds eight IBI products.

## v19.18

THE BACKGROUND MUSIC PAUSES IN A HIDDEN TAB. The tune kept playing while the shop sat in a background tab, so it was heard on top of videos in other apps. It now pauses when you switch to another tab and resumes when you come back.

## v19.17

EVERY PRODUCT REACHES THE HOME PAGE. The grid shows 24 products and loaded the rest only when a hidden scroll trigger fired; a fast scroll or a redraw at the bottom left 71 products, all the jewellery among them, never shown. A Show more products button now sits under the grid and the scroll trigger re-checks after every redraw.

## v19.16

🍶 CERAMIC PRODUCTS HAVE THEIR OWN SHELF. The glazed ceramic bowls and pickle jars used to sit under Food Products and Spices because their titles mention pickle and spices. They now appear together under a new Ceramic Products heading, right after Clay and Terracotta.

## v19.15

📲 THE ADMIN CONSOLE INSTALLS AS ITS OWN APP. On a phone, open the admin page in Chrome and choose Install app: it gets its own ADM icon and opens full screen, separate from the IBI Shop app. Nothing changes for shoppers or sellers.

## v19.14

✨ AI LISTINGS APPEAR AS SOON AS THE AI FINISHES. ✨ Generate & Fill used to wait about a minute and a half longer while a copy was being saved to the IBI Google Doc. The listing now fills in the moment it is written, the Google Doc copy is saved in the background, and a busy Google server is retried once automatically.

## v19.13

📱 THE PRODUCT PAGE FITS THE PHONE AGAIN. On phones the product page had grown wider than the screen, so the Buy Now button, the seller card and the description scrolled off to the right. The page now stays exactly as wide as the screen, on every product.

## v19.12

⚡ THE SHOP PICKS UP EVERY UPDATE ON THE NEXT OPEN. The service worker now re-checks each of the shop's own files with the server on every load, so a new release shows the moment the page is reopened instead of up to ten minutes later. No visible change otherwise.

## v19.11

🧹 A STRAY ERROR FROM SLOW SERVER REPLIES IS GONE. When the sheet answered after the page had stopped waiting, the late reply called a callback that no longer existed and the browser logged an error. Late replies are now quietly ignored. No visible change.

## v19.10

📲 PAY BY GPAY OR ANY UPI APP RIGHT AT CHECKOUT. Step 3 of the order form now shows a QR code for the exact order total with the order number already filled in — scan it with GPay, PhonePe, Paytm or BHIM, or tap Open UPI app on a phone. One more button sends the order to WhatsApp with a line for the UPI reference so we can confirm and dispatch. The Zoho card/UPI button and the plain WhatsApp order stay as they were.

## v19.9

🎬 WATCH THE GST REPORT GENERATOR BEFORE YOU TRY IT. The GST card now carries a two-minute demo video, narrated in nine languages — English, Hindi, Tamil, Telugu, Kannada, Malayalam, Marathi, Gujarati and Bengali — with a language picker that starts on the language of the visitor's phone. The same demo plays inside the app's help assistant, which itself answers in eleven Indian languages.

## v19.8

🧾 THE GST REPORT GENERATOR IS NOW PRICED PER RETURN. One free trial run on the seller's own files, then ₹299 per report (one tax period, with the portal JSON and the analysis sheet), ₹2,999 for a year of unlimited runs or ₹6,999 for three years — set between the bare converter software at ₹99 a month and the assisted filing services at ₹499 to ₹998 a month. The card now shows the per-report price and a Try it free button.

## v19.7

💸 IBI APPS PRICES SET AT THE LOW END OF THE MARKET. After checking the Indian and international competition, the four seller editions were repriced: GST Report Generator Pro ₹99 a month and Business ₹249; Finance Tracker Pro ₹99 a month or ₹899 a year; BG Remover from ₹149 for 100 images to ₹999 for 2,000; Invoice & Label Separator free for 300 pages a month, Pro ₹49 a month or ₹399 a year. Prices include GST; outside India the same plans are shown in US dollars. The cards on this shelf now carry the new figures.

## v19.6

💼 THE DIGITAL PRODUCTS SHELF NOW HOLDS EVERY PIECE OF IBI SOFTWARE, SEVEN IN ALL. Four new seller editions from IBI Apps join the shelf: the IBI GST Report Generator (the month's Amazon, Flipkart, Meesho and ShopClues GST files in, the GSTR-1 tables, portal JSON and a returns analysis out), the IBI Finance Tracker (ledger, monthly plan, commitments, ten-tab reports, voice entry), the IBI BG Remover (clean product photos on the IBI Cloud engine, no API key) and the IBI Invoice & Shipping Label Separator (labels for the parcel, invoices for the file). IBI VideoEditorC Pro is listed too. One IBI account works across the four new apps; every app has a free plan and prices include GST. The cards are now a uniform grid — three across on a wide screen, one on a phone — with a single note that the plan is bought inside each app.

## v19.5

🛒 A SECOND PIECE OF IBI SOFTWARE ON THE SHELF: PRODUCT LISTINGS MASTER. The Digital Products section now holds two cards side by side on a wide screen and stacked on a phone. The new one is IBI Product Listings Master, the subscription tool for sellers: enter a product once and it writes the listing each marketplace wants — Amazon India, Amazon Bazaar, Flipkart, Shopsy, Meesho, ShopClues, this marketplace and seven more — inside that platform's own character limits, past its banned-word and repetition rules, with the Legal Metrology declarations checked, a score out of 100, and the platform's own upload sheet to download. It carries a free plan with every channel unlocked, then ₹499, ₹1,499 and ₹3,999 a month, all including GST. Like the PoS it is deliberately not a catalogue row — no shelf count, no courier, nothing in Track My Order — and the plan is bought inside the app itself at listingsmaster.indiabusinessinternational.online. A second footer link under Sell with Us points sellers to it.

## v19.4

💼 IBI'S OWN SOFTWARE IS NOW ON THE SHELF: A DIGITAL PRODUCTS SECTION. The home page carries a Digital Products section, below Watch & Shop and above Shop by Category, presenting the IBI Hospitality Industry PoS — the subscription billing app for tea shops, tiffin centres, restaurants and small hotels (works offline, UPI QR with the exact amount, WhatsApp bills, expenses and profit, 11 Indian languages). The card shows the plans (₹249 a month, ₹1,999 a year, ₹9,999 lifetime, all including GST, first month free) with Start free trial, Demo & pricing and Ask on WhatsApp. It is deliberately not a catalogue row: a subscription has no shelf count and no courier, so it stays out of the stock sync, the WhatsApp catalogue feed and the cart, and the purchase completes inside the app itself, where the licence activates by itself. A footer link under Sell with Us points business owners to it as well.

## v19.3

↩️ BACK FROM A VIDEO RETURNS TO THE PRODUCT PAGE IT CAME FROM. Opening a video from Watch it in action on a product page and pressing Back now lands on that product page again, exactly as it was, instead of on the home screen. The cart and Visit store buttons on the video page still leave both pages behind, as they should.

## v19.2

🗓️ THE RECORDED DATE READS AS A DATE AGAIN, AND SHARE ALWAYS COPIES. The sheet had turned a typed "25 Sep 2023" into a date cell and the watch page then printed the raw computer form of it ("Mon Sep 25 2023 00:00:00 GMT+0530 …"); dates now print day-first with a named month wherever they appear, and the backend stores them as text so it cannot happen again. The YouTube player's own Copy link button was blocked inside the shop ("Unable to copy link to clipboard") because the frame was never granted clipboard access — granted now — and the shop's Share button gained a fallback copy for browsers that refuse the modern clipboard call. Also: a video opened from a shared link or after a page refresh now has the shop underneath it, so Back returns to the store instead of leaving the site.

## v19.1

📺 EVERY PRODUCT VIDEO ON THE IBI YOUTUBE CHANNEL NOW SHOPS ITSELF. The channel's public uploads are read each night, each video is joined to the listing it shows — by the product link in its description when there is one, otherwise by its title, and a video that shows a family (a chain in six colours, three rice-pot sizes) pins every one of them — and the result is published as a feed the shop imports on its own: new videos appear in Watch & Shop as approved house-brand videos, changed titles and thumbnails refresh, and a video taken off YouTube is hidden here the same day. Nobody types a video in again. The home rail shows the newest video for each product, thirty at most, with the rest under More to watch; the admin desk gains a Sync channel feed button for an immediate import and a report lists the uploads still unmatched so a product link can be added to their YouTube description.

## v19.0

▶ WATCH & SHOP: SHOPPABLE VIDEOS, THE AMAZON LIVE WAY. The storefront now carries a Watch & Shop rail — product videos with the products pinned beside the player, so a shopper adds to the cart while the video plays instead of hunting for the item afterwards. Each video opens on its own page: the player on the left, a Shop this video list on the right that lights up the product the moment it appears on screen (tap the time-stamp to jump there), Add to Cart for a plain product and See details for one with options, the recorded date under the title, the seller's card with Visit store, a Share button and More to watch below. A product page shows Watch it in action when a video features that item, opening at the exact moment. Sellers submit videos from a new Videos tab in Seller Central — a YouTube or .mp4 link, a title, the recording date and up to 20 of their own listed products pinned with mm:ss — and IBI approves, hides or features them from the admin desk; the seller is emailed when a video goes live. The rail stays hidden until at least one approved video has a product on sale, so the shop never shows an empty room. Live streaming with chat is the next phase and uses the same page.

## v18.3

🛒 THE CART IS THE TRUTH, NOT THE ASSISTANT'S SENTENCE. A pack size such as "4 Qty" is now understood as one pack, never as four units; asking the assistant to add something it already added no longer doubles it (the line is set, not stacked); a new "change quantity" ability lets it raise or lower units without removing and re-adding; and after any reply that changed the cart, the shop itself prints the real cart — every line, pack, unit and the total — under the reply, with View cart and Checkout buttons. The seller's Max order qty is now enforced in the cart as well as on the product page: repeated Add clicks could exceed it before. Prompted by a live chat where two packs of coconut broom sticks were counted and a shopper was told a total that did not match what they meant to buy.

## v18.2

⚡ THE ASSISTANT ANSWERS SEVERAL TIMES FASTER AND TALKS WHILE IT THINKS. Replies now stream in word by word instead of arriving all at once, product cards appear the moment a search finds them — before the sentence about them is even written — and the engine is given a far shorter brief (the store's rules and scope instead of the whole product list), which cut its reading time from about 21 seconds to about 5. Answers are capped at two short sentences. A typical question that took 45 to 90 seconds now shows products in roughly 10 seconds and finishes in about 20.

## v18.1

🛍️ THE ASSISTANT NOW ANSWERS WITH PRODUCT CARDS, NOT TEXT. Whenever Ask IBI recommends or compares products, the products appear as tappable cards in the chat — photo, price, MRP, stock, seller, View and Add buttons — and the reply keeps to a sentence or two about which one to pick. Product codes never appear in the conversation: if the AI names one, the shop swaps it for the product's name and draws the card, and if the AI searched but forgot the cards, the shop shows the top matches itself. The engine is also told to put every recommendation on cards and to leave price tables to them.

## v18.0

✨ AN AI SHOPPING ASSISTANT NOW HELPS EVERY SHOPPER, THE AMAZON RUFUS WAY. A floating Ask IBI button on the storefront, and a link in the menu bar, open a chat that knows the whole live catalogue and the store's policies: describe the occasion, budget or size and it searches, compares real prices and specifications, puts product cards in the chat, adds the right pack or colour to the cart, opens the product page, the cart, the order form or Track My Order on request, and answers in the shopper's own language, Tamil and Hindi included. It only ever talks about products actually on sale here, never invents a price or a stock position, and never places the order or touches payment — checkout stays with the shopper on the usual order form. The AI key sits on IBI's own Cloudflare server at agent.indiabusinessinternational.online, not in the page; until that server is switched on, the button says the assistant is being set up.

## v17.1

📲 THE WHATSAPP BUSINESS CATALOGUE NOW FILLS ITSELF FROM THE STOREFRONT. Every approved iINTELLIGENCEi listing is published as a Meta product feed at /meta-catalogue-feed.csv, rebuilt with the half-hourly catalogue snapshot. Meta Commerce Manager fetches that file on a schedule and keeps the WhatsApp Business catalogue in step with the shop — title, description, MRP and selling price, in-stock or out-of-stock, up to ten photos and the product-page link — so a listing edited here reaches WhatsApp on the next fetch with no manual re-upload. House-brand listings only: other sellers' products stay off IBI's WhatsApp catalogue.

## v17.0

⭐ VERIFIED REVIEWS AND SELLER RATINGS, THE AMAZON WAY. Only a customer whose order shows Delivered can review — from Track My Order, with a star rating, headline, text and photos for each item, and a separate rating for the seller. Reviews post at once under the customer's first name and last initial with a Verified purchase badge; one review per item per order, so no listing can be stuffed. Product cards and product pages now show the real star rating and count, the product page carries the review list with a rating breakdown and the seller's public response, and the seller's store page shows the seller rating. Seller Central has a Reviews tab — seller rating, product rating, a negative-feedback rate against Amazon's 1% target, every review with a reply box — and the Seller Rating tile that was hidden since v11.1 lights up the day the first buyer rates. IBI can hide a review that breaks the guidelines from the admin desk. Low ratings email the seller and IBI at once.

## v16.0

🚚 SELLERS NOW RUN THEIR OWN ORDERS, RETURNS AND PAYMENTS — THE AMAZON SELLER CENTRAL WAY. Manage Orders replaces the read-only order list: every order shows a Ship-by date, and the seller confirms it, marks it packed, confirms the shipment with the carrier and tracking ID, marks it delivered, or cancels it with a reason — each step emails the customer, and the customer's Track My Order page (now order ID plus mobile number, read live from the sheet instead of a demo timeline) shows the carrier and tracking number the moment they are entered. Packing slip and shipping label print from the order card. Manage Returns: a customer requests a return from Track My Order with Amazon's reason list and photos; the seller authorizes, declines with a reason, or marks the item received; IBI records the refund, and it lands as an adjustment on the seller's statement. Payments: settlement periods — the Monday after the 7-day return window — with item total, 5% commission, 18% GST on the commission, refunds and net, printable and downloadable as a spreadsheet. Registration verifies the email with a 6-digit code before the PIN can ever be sent to it; Forgot PIN emails a fresh PIN to the registered address; Change PIN sits in Profile. Seller Central opens with Complete-your-setup — agreement, identity, bank, KYC, first listing, first approval — and an Account Health strip with late-shipment, cancellation and return rates against Amazon's targets. Bulk Upload gains an IBI template download and a processing report. Also fixed: customer orders were never reaching the Orders sheet (the save demanded a CEO token a shopper does not have); orders now save for everyone, with prices re-checked against the catalogue.

## v15.0

🪪 SELLER ONBOARDING NOW MEETS THE MARKETPLACE STANDARD: AGREEMENT, BANK, ADDRESS AND KYC. Becoming a seller is a four-step form, the same sequence Amazon, Flipkart and Meesho use. Step one takes the business details with PAN made mandatory and GSTIN optional for the unregistered; step two the registered address with state and pincode, and the pickup address; step three the payout bank account, typed twice and checked against the IFSC format; step four the KYC documents — PAN card, GST certificate, cancelled cheque and address proof — uploaded to a private folder that is never publicly shared, and a tick to accept the new Seller Agreement & Policies, a public page linked from the footer that sets out the 5% commission, weekly payouts, shipping and return terms, prohibited items, and the grievance officer the E-Commerce Rules require. The form cross-checks the PAN against the PAN embedded in the GSTIN and the GSTIN's state code against the state chosen, so a mistyped number is caught before it reaches us. The Profile tab now shows all of this — the bank account masked to its last four digits, each document's status, and the KYC verdict — and lets the seller correct it; changing the bank account or a document puts KYC back to Pending for re-verification. The admin panel shows every detail, the documents, and a KYC status the team sets to Verified or Rejected with a note the seller sees. Backend: eighteen new columns on the Sellers sheet, added automatically, and a profile-update call that needs the seller's own PIN, so a seller can finally save their profile without a CEO token.

## v13.0

💍 THE JEWELLERY IS NOW CALLED FASHION JEWELLERY, SITS TOGETHER, AND COUNTS ITSELF FROM THE JEWELLERY REGISTER. Three things, all about the same four listings. First the name: the department was headed "Imitation Jewellery" and now reads "Fashion Jewellery" everywhere it appears — the shop heading, the department bar, the category menus and the admin panel. Second, they are together at last: only one of the four was appearing under that heading, because the shop decides which family a product belongs to by reading its title, and these titles say "Crystal Stone Pendant" — so three chokers were being filed under Stone Products, in a different part of the page from the one they belonged to. A listing's own category is now trusted ahead of the wording of its title, so all four sit in one place, and any jewellery listed in future joins them automatically. Third, and the reason they all read Out of Stock: fashion jewellery is not counted in the Stock Availability app at all — it has its own register, the IBI Fashion Jewellery app on the office laptop — so the nightly job could find no count for any of them and the rule that nothing may be sold unless it can be shipped took every one off sale, while about thirty-four pieces sat on the shelf. The shop now asks the jewellery register for those listings and the Stock Availability app for everything else, and the jewellery app tells the shop the moment a piece is added or sold, so the two agree within the minute. Colour is treated as part of the product's identity here, because in this department one piece differs from the next by nothing else: a chain recorded as Red & Black can no longer hand its count to the plain Black variant, and where two variants of one listing both point at the same shelf neither is allowed to claim it — that is a warning to fix the listing, not a number to guess at. If the laptop is off, the jewellery listings are left exactly as they are rather than emptied.

## v14.0

⬆️ A WHOLE CATALOGUE CAN NOW BE LISTED FROM THE SELLER'S OWN EXCEL SHEETS. Seller Central has a new Bulk Upload tab. A seller drops in the product sheets they already use on Meesho, Flipkart or Amazon — several files at once, in any of those layouts — and the shop reads them itself: every product becomes one listing with its colours and sizes laid out as variations, the photos come from the image-link columns of the sheet, and the HSN code, GST rate, brand, weight and packing size are carried across. A review table then shows each listing with its MRP and the seller's transfer price, asks for the selling price (with a one-click fill for every row at a chosen discount off MRP, and a floor that keeps the transfer price intact after IBI's 5% commission), lets the category be corrected, and marks anything that is not ready. Upload sends the listings one at a time to IBI for the usual review, says which ones were already listed, and the seller then edits prices, stock and photos from My Products exactly as before. Built for Sathya Sales Corporation, Agra, whose 45-listing footwear, leggings and bags catalogue arrived this way, and open to every seller.

## v13.1

🎵 THE SHOP NOW HAS ITS OWN MUSIC. An upbeat, high-energy beat track plays quietly in the background — at half volume, never louder — for everyone who opens the shop, looping continuously as they browse. The track is an original composition made in-house for IBI, so it is completely copyright-free: no licence, no royalties, no takedown risk, and nothing owed to anyone. A speaker button now sits at the top of every page, right beside the version badge: one tap silences the music, another brings it back, and the choice is remembered on that device — a customer who mutes it will not hear it again on their next visit unless they ask for it. One honest note about how browsers behave: they do not allow a website to make sound before the visitor has touched the page at all, so on a very first visit the music may hold its breath until the first tap or scroll, then begin. Nothing about products, prices, the cart or checkout changed.

## v13.2

🎵 THE MUSIC IS NOW CALMER AND WARMER. The background track introduced this morning was an energetic dance beat; it has been replaced with a gentler piece composed the same way, in-house and copyright-free. The new tune is slower, led by soft electric-piano notes over warm sustained chords, with a quiet kick and brushed percussion instead of the hard club drums — pleasant to leave on while browsing rather than something that demands attention. Everything else about the music is unchanged: it still plays for every visitor at half volume, still loops seamlessly, and the speaker button at the top still mutes or restores it with the choice remembered on that device. Devices that already heard the old tune will pick up the new one automatically — the shop now asks for the track under a new address, so no stale copy can keep playing the old beat.

## v13.6

📋 THE BUILT-IN PRODUCT CATALOGUE NOW CARRIES ALL 322 NAMES. The list of product names, HSN codes and GST rates that sellers pick from was refreshed wholesale: every old entry was removed and the list rebuilt from the master price sheet (262 products) plus the IBI Fashion Jewellery register (60 pieces), so all sixty jewellery designs now appear in the picker even when the live catalogue feed cannot be reached. Nothing changes for shoppers.

## v12.15

🔑 SELLER LOGIN AND “MY PRODUCTS” NOW WAIT LONG ENOUGH FOR THE SHEET TO ANSWER. Signing in to Seller Central often failed and said the server could not be reached, and the product list either sat on “Loading…” or quietly showed an older copy. The account and the PIN were never the problem. Every Seller Central request was giving the Google sheet between six and ten seconds to reply and then throwing the answer away, with no second try. Timed on the live system this morning, the same sign-in request came back in 9 seconds, then 22, then 77, then 6, then 3 — so the reply was usually still on its way when we stopped listening. Sign-in, the product list, opening a listing to edit, orders and earnings now wait up to 25 seconds and try three times before giving up, which is what the shop front was already doing for customers. While it waits it tells you what is happening instead of sitting silent, and if it truly cannot get through it now says the sheet is busy rather than blaming your connection. Three related things were put right at the same time. A warning that the list was a saved copy rather than the live one had been written into a box that did not exist on the page, so nobody ever saw it — the box is now there, and it also says when a retry is under way. A failed load can no longer overwrite your saved copy with an empty list, which is what could make the next visit open on an empty shop. And the orders page no longer reports “no orders yet” when what actually happened is that the sheet did not answer. Pausing and deleting a listing also wait longer, but they are still sent only once, because a request that timed out may already have been carried out and must not be repeated.

## v10.9

🏷️ THE BADGE NO LONGER FLASHES “v4.15” BEFORE SETTLING ON THE REAL VERSION. You spotted it on a hard refresh, and you were right to ask — but nothing was wrong with the update: the page was showing you a number that had been sitting in the page itself since April and was never changed again. The badge is written into the page as plain text, and the small script that replaces it with the CURRENT version sits about 430 lines further down. A browser draws the page as it reads it, so it painted the old “v4.15” first and only swapped in the real version a moment later when it reached that script. Normally the page is already cached and that moment is far too short to notice; a hard refresh throws the cache away, so reading the page takes longer and the flash becomes visible. The badge is now left EMPTY in the page and filled in only by the script, so a wrong version can never be shown at any point — you will see a blank badge for a fraction of a second, then v10.9. Checked the rest of the page for the same kind of stale leftover: the only other one was the “All Products (343)” heading, already fixed in v10.7.

## v10.8

🔀 THE HOME PAGE NOW FOLLOWS YOUR ARRANGEMENT EXACTLY, ROW BY ROW. After v10.6 the order was being honoured almost everywhere — “All Products” listed your 16 products as 1, 2, 3 … 16 — but the “New Arrivals” strip printed its four products BACKWARDS: it showed your #16 Coir Rope, #15 Broom Sticks, #14 Palmyrah Brush, #13 Coir Brush, in that order. The reason: that row was written to show the newest listings first, and it worked out “newest” by taking the catalogue from the BOTTOM UP — which was fair enough when the list always arrived in the order things were listed, but stopped being true the moment v10.6 made the shop respect your own arrangement. Position now means where YOU put a product, not when it was listed, so reading it backwards produced an order nobody had asked for. It no longer reverses anything: the row shows your #13, #14, #15, #16 in your order. So the full home page now reads: Featured Products = your #1 to #12, New Arrivals = your #13 onwards, and All Products = all of them, 1 to 16 — every one of them in the order you set in 🔀 Arrange order. Note on the split: with 16 products the Featured row fills up with the first 12 and the rest flow into the next row; if you want a particular product on the home page, put it in your top 12.

## v10.7

🛍️ FIX: THE SHOP SOMETIMES SHOWED NO PRODUCTS AT ALL. Measured on your live site: the shop asks Google Apps Script for the product list, and five requests back to back took 2.2, 2.4, 2.6, 5.7 and 11.0 seconds. The app gave up after 10, so roughly ONE VISIT IN FIVE hit the slow one — and when that happened the code simply stopped, with no retry, no message and nothing on the page. Since the old demo products were removed, that left a completely empty shop reading “Showing 0 of 0 products”, exactly what you saw. Nothing was ever wrong with your listings or the sheet. Three changes. (1) The app now waits 15 seconds instead of 10, which covers the slow tail. (2) If a request still fails it AUTOMATICALLY TRIES AGAIN, up to three times. (3) If all three fail, it falls back to the last catalogue that loaded successfully on that device, with an honest amber note saying so and a “Try again” button — and if there is no saved copy either, it says “Could not load the products” with a Try again button instead of showing an empty page. ⚠ Deliberately NOT cached over: an answer that genuinely says “this shop has no products”. That is a real answer and is shown as-is, so deleting listings can never be undone by an old saved copy (the trap fixed in v10.3). All five situations were tested: normal load, everything failing with no saved copy, everything failing with a saved copy, a genuine empty shop, and a request that fails twice then succeeds. ALSO FIXED: the “All Products” heading always read “(343)” — a leftover number from the old demo catalogue that was written into the page and never updated, which is why the heading claimed 343 while the line beside it correctly read 0. It now shows the real count.

## v10.6

🔀 FIX: “Arrange order” SAVED but changed nothing on the storefront. Your arrangement was never lost — the sheet had it stored correctly all along (positions 1 to 12) — the shop simply was not reading it. When the storefront loads, it first groups variation families and, at the end of that step, takes a SNAPSHOT of the product list; every row a shopper sees (Featured, New Arrivals, All Products, a seller store) is drawn from that snapshot. The sorting ran one line LATER, so it reordered the real list but not the snapshot that had already been taken — the shop went on showing the order the products happened to sit in on the sheet. The two steps are now the other way round: sort first, then snapshot. Checked against your live shop: it was showing Therali, Stone Diya, Achu, Mars… (sheet order) and now shows your saved 1-to-12 order — Stone Diya, Therali, Biryani Leaves, Men’s Cotton Polo, Mars Polo, Achu Murukku, Tea Mug, Food Strainer, Square Tray, Coir Brush, Palmyrah Brush, Palm Leaf Sulavu. TWO smaller faults in the same feature are fixed too. (1) After pressing ✔ Save order, the new positions were written to the wrong place on your device — a name nothing ever reads — so the saved copy still held the OLD positions and going to another tab and back to My Products repainted the order you had just replaced. (2) That saved copy is stored in sheet order, and My Products painted it as-is for the second it takes the sheet to answer, so the list visibly jumped. Both now use the same name and the same sorting, so what you arrange is what you see, immediately and after a refresh.

## v10.5

📋 ONE SPELLING SLIP NO LONGER HIDES A PRODUCT YOU HAVE LISTED. Found while re-checking the Catalogue Tracker with the corrected master: your new Biryani Leaves listing was sitting in 🕐 Pending even though it is live. The catalogue name is “Biriyani | Rambai | Pandan Leaves, 10 Qty Pack, 1 Qty” and the listing carries Rambai AND Pandan AND Leaves — three of the four identifying words — but it spells the fourth “Biryani” instead of “Biriyani”. Because that was the rarest word in the name, the tracker treated it as the one word that MUST appear and refused the whole match on a single missing letter. Now two of the near-rarest words matching counts as evidence just as strong as the single rarest one. Ordinary words can never satisfy this — “natural”, “coconut” or “leaves” appear in dozens of your names and rank nowhere near the top — so the checks that stopped the wrong ticks in v10.3 are untouched: “Natural Organic Coconut Husk” and “Hibiscus Leaves” are still correctly Pending. Checked against all 12 live listings and all 268 names: 34 Completed, every one of them verified as a real listing or a real variation of one, and nothing that was correct before was lost.

## v10.4

🗂️ PRODUCT CATALOGUE REFRESHED TO 268 NAMES, straight from your two master spreadsheets (IBI_Complete_Product_Master_HSN_GST.xlsx and List of Product Names — they hold exactly the same 268 names, so it does not matter which one you upload to the 📋 Catalogue Tracker). Three things changed. (1) NEW: “Therali Leaves, 100 Qty Pack, 1 Qty” — it was in your spreadsheet but in none of the apps, so it could not be picked from any product list. (2) CORRECTED: the Dog Chain was still recorded here at the old size “170x10x 2 cm”; it is now “170x2x2 cm” as your master says, on both the 1 Qty and the 2 Qty entry. (3) ⚠️ FIXED A GST TRAP: the HSN code for both Therali Leaves rows is 07099990, but in the spreadsheet those two cells are stored as NUMBERS, and a number cannot begin with a zero — so Excel is holding 7099990 and the leading zero is gone. The app now carries the correct 8-digit 07099990. **Please repair it in the spreadsheet too** (cells C221 and C222 of the “IBI Product Master” sheet): format them as Text, then retype 07099990 — otherwise anything else reading that file gets the wrong code. Every other HSN in the file is already stored as text and is fine. The same 268 names were pushed to all the other tools that carry the list — the ✨ AI product-name box here, the Listing Generator, Order Processing, Returns Logger, Dimensions Logger and Stock Availability — so they can no longer disagree with each other.

## v10.3

📋 THE CATALOGUE TRACKER WAS COUNTING THE WRONG THINGS, in three separate ways. It is fixed and now reports what you have actually listed. (1) DELETED LISTINGS KEPT COUNTING. When the sheet answered “you have no listings” — exactly what it says right after 🗑️ Delete all listings — the app treated that as a failed call and quietly put its saved copy of the OLD list back. So the 52 listings you deleted went on being ticked off as ✅ Completed. An empty answer is now taken at face value; only a genuine no-reply/timeout falls back to the saved copy, and it says so. The Catalogue tab also re-reads your listings from the sheet EVERY time you open it (and has a 🔄 Re-check button), instead of trusting whatever was left in memory from before — that is why a delete made in one tab never reached the tracker in another. (2) PRODUCTS YOU HAD LISTED WERE STILL SHOWN AS PENDING. A colour × size listing (9 shirts in one listing) counted as ONE product, because the tracker only understood a Quantity axis and ignored every other kind of combination. It now reads each combination’s own name — which is normally your catalogue name word for word — so all 9 Mars Polo shirts and all 3 Men’s Cotton Polo shirts are correctly Completed. (3) PRODUCTS YOU HAD NEVER LISTED WERE TICKED OFF. The name-matching was too loose: “Natural Organic Coconut Husk” was marked Completed because a Coir Brush listing happens to contain the words “natural” and “coconut”, and “Hibiscus Leaves, 50 Qty Pack” was marked Completed against Therali Leaves because both say “leaves”. Matching now weighs each word by how rare it is across your list — “aluminium” is in a dozen names and proves nothing, “sulavu”, “husk” or “hibiscus” names the product — and a match is refused unless that identifying word really is in the listing, the pack quantity agrees, and the dimensions do not contradict. Duplicate variation rows can no longer grab a second name either. On the live catalogue the count went from 25 completed (3 of them wrong, 12 real ones missed) to 32 completed, all verified correct. The summary line now also states how many live listings it compared against.

## v10.2

🔒 EVERY OWNER-LEVEL CONTROL IS NOW BEHIND THE SAME PIN, not just the two delete buttons. I went through Seller Central tab by tab and found two more things staff could reach. (1) 📋 Catalogue tab → “🗑 Clear list”, which wipes the uploaded product-name list — now hidden unless the PIN is entered. (There is no “Delete all listings” button on that tab; Clear list was the destructive one there.) (2) 👤 Profile tab → the whole “💾 Data Backup & Restore” card: Restore OVERWRITES the saved data on the device, and Download exports a snapshot of your products, orders and catalogue — both are owner jobs, so the card is now hidden too. All of them obey the same rule as the delete buttons: invisible until you click “iINTELLIGENCEi” top-right and enter the PIN, visible for 15 minutes, and the actions themselves re-check the unlock so nothing can fire from a stale button. Left alone on purpose, because staff need them for everyday work: “Discard” a half-finished draft, “Reset” the Add-Product form, removing a photo or a variation row while editing, and Sign Out.

## v10.1

🙈 THE PIN IS NOW HIDDEN AS YOU TYPE IT. The owner unlock used the browser’s own pop-up box, which shows whatever you type in PLAIN TEXT — “8899” sat there on screen for anyone standing behind you to read, and a browser box cannot be masked. It has been replaced with IBI’s own PIN box: the digits show as dots, the browser is told not to remember or offer to save it, and the number is wiped from the page the instant it is checked. Press Enter to confirm, Esc or Cancel or a click outside to dismiss — and it still says only “Enter PIN”, never what it unlocks. v10 — 🔒 DELETING IS NOW OWNER-ONLY AND INVISIBLE TO STAFF, and 👁️ PREVIEW NO LONGER SIGNS YOU OUT. (1) “🗑️ Delete all listings” and the “🗑️ Delete” button on every listing are not shown at all any more. Staff working in Seller Central do not see that deleting is even possible — they still have Edit, Pause, Preview and 🔀 Arrange order — so a listing cannot be lost to a mis-click or a curious click. To reveal them, click your account name “iINTELLIGENCEi” in the TOP-RIGHT corner and type the PIN. It looks like ordinary text — no button, no underline, no tooltip — and the box just says “Enter PIN” without saying what it is for. Once unlocked the delete buttons appear for 15 minutes; clicking the name again hides them at once, and they hide themselves on sign-out, on closing Seller Central and on a page reload. The delete actions re-check the unlock themselves, so an expired session can never delete. ⚠️ Be clear what this is: it HIDES the controls from staff, which is what was asked. It is NOT a security wall — anyone who can sign in to the seller account could still reach the delete function another way, because the server checks the SELLER’s PIN, not this one. Real enforcement would need a separate login for each staff member. (2) FIX: previewing one of your APPROVED listings quietly SIGNED YOU OUT of Seller Central — the preview closed the dashboard instead of minimising it, which clears the login — so “← Back” had nowhere to return to and dumped you on the public storefront. Preview now keeps you signed in, the button reads “← Back to Seller Central”, and it takes you straight back to My Products.

## v9.9

🔀 YOU CAN NOW ARRANGE YOUR LISTINGS IN ANY ORDER YOU LIKE. Seller Central → My Products has a new “🔀 Arrange order” button. Press it and every listing shows its position number with three controls: ⩲ sends it straight to the top, ▲ and ▼ nudge it one place, and you can simply DRAG a card and drop it wherever you want it (dropping moves it to that position — it does not swap the two). So bringing your 3rd listing to 1st, or your 9th to 1st, is one click or one drag. Press “✔ Save order” and that becomes the order SHOPPERS see on the storefront — in Featured Products, New Arrivals and All Products alike. Cancel changes nothing. Your own My Products list is shown in the same order, so what you arrange is exactly what you see. A listing you have not arranged yet always sits AFTER the ones you have, in the order it was listed — so adding a new product never barges into the front of a shelf you have carefully laid out; drag it up whenever you want it there. ⚠️ THIS ONE NEEDS THE BACKEND UPDATED: the order is stored in a new “Sort Order” column (26) in the product sheet, so IBI_Seller_Backend.gs must be re-pasted into Apps Script and re-deployed before Save will work.

## v9.8

🗂️ FULL AMAZON-STYLE CATEGORY LIST. ② Category went from 8 departments (only Jewellery had shelves under it) to **16 departments with 79 shelves**, modelled on Amazon India: Electronics · Clothing & Fashion · Home & Kitchen · Grocery & Food · Beauty & Health · Jewellery · **Pet Supplies** · Baby Products · Toys & Games · Sports & Fitness · Books & Media · Car & Motorbike · Office & Stationery · Industrial & Scientific · Musical Instruments · Handmade & Handicrafts. Each one is a proper heading in the dropdown with its shelves indented under it — Pet Supplies has Pet Food & Treats, Pet Accessories, Pet Grooming, Pet Toys, Pet Beds & Housing; Home & Kitchen now has Kitchen & Dining, Cookware, Storage, Décor, Furniture, Bedding, Cleaning, **Pooja & Spiritual**, Garden and Tools. Start typing in the dropdown to jump straight to a shelf. You can still pick just the department (“Home & Kitchen — all”) if none of the shelves fit. Every existing listing keeps its category exactly as it was — nothing was renamed or removed. Two things that were quietly broken are fixed too: (1) picking a shelf used to HIDE the product from its own department — a listing filed under a Jewellery shelf did not appear when a shopper filtered by Jewellery, because the filter demanded an exact match; a department now includes everything on its shelves. (2) The category list existed in three separate places in the code that had already drifted apart (the seller dropdown offered 8, the home page tiles showed 10, the filter buttons showed 5) — all three are now generated from ONE list, so they can never disagree again. The home page tiles and filter buttons also only show departments that actually have products, instead of opening onto an empty shelf.

## v9.7

🏠 THE SAME PRODUCT NO LONGER APPEARS IN THREE ROWS ON THE HOME PAGE. “Featured Products” and “New Arrivals” were both just taking products off the top of the catalogue — Featured showed the first 12, and New Arrivals had no real “new” information so it fell back to the last 12 — so with a small catalogue every row printed the SAME items, and then “All Products” printed them a third time. Each of the three rows now takes only products the rows above it have NOT already shown, and “New Arrivals” genuinely means the most recently listed products (newest first). If that leaves a row with nothing to show, the whole section hides itself instead of leaving a lonely heading over an empty strip — so the “🔥 Deals of the Day” heading no longer sits above a blank space either. “All Products” still lists everything, which is correct — that is the full catalogue. As you add more listings the rows will naturally fill with different products.

## v9.6

📖 Two reading fixes. (1) BULLET HEADINGS ARE NOW BOLD AND DARK. Each of the 5 points starts with a short capitalised heading and a colon (“VERSATILE POOJA LAMP:”), but it was printed in exactly the same weight and grey as the sentence after it, so the five points read as one grey wall. The heading is now bold and near-black, making the list scannable at a glance — on the product page and in the quick-view. Only a genuine short ALL-CAPS lead is treated this way, so a colon in the middle of a sentence is left alone. (2) FIX: the auto-sliding photos dragged the page back to the top while you were reading. Every time the photo changed, the app scrolled the newly-highlighted thumbnail into view — harmless when you clicked an arrow yourself, but once the photos started advancing on their own (v9.3) it fired EVERY SECOND, so reading the description, the details table or the reviews became impossible: the page jumped back up to the gallery again and again. The thumbnail strip wraps onto a second row rather than scrolling sideways, so “scroll it into view” actually scrolled the WHOLE product page. It no longer touches the page scroll at all — the active thumbnail is simply highlighted, and only if the strip itself is genuinely side-scrollable does it nudge that strip alone. The photos still change every second, the counter and highlight still follow, and arrows / ←→ keys / swipe are unchanged.

## v9.5

💎 “Luxurious & Premium” is now the DEFAULT writing tone, and ⏳ the ✨ AI button COUNTS DOWN. (1) Every new listing starts on Luxurious & Premium instead of “Professional & Engaging”, so you no longer have to change the dropdown each time — and pressing Reset brings it back to Luxurious & Premium rather than leaving whatever was last picked. You can still switch tone per listing whenever you want. (2) The button now tells you how much longer to wait — “⏳ Writing your listing… about 26s left” — instead of only counting the seconds that have passed. The estimate is not a guess pulled from thin air: it learns from YOUR own generations, moving halfway towards however long each successful run actually took (45s to start with). If a run goes past the estimate it never shows a negative number — it says “Almost done…” with the time so far.

## v9.4

🔍 CLICK ANY PHOTO TO SEE IT BIG, and ✨ THE AI BUTTON NO LONGER LOOKS DEAD. (1) Thumbnails are 72–82px — big enough to spot a photo, useless for checking one. Now clicking ANY photo opens it full-screen: the ④ Product Images tiles, every photo in a combination row’s PHOTO column, the ✨ AI panel’s own photos, and the buyer’s product page (whose main image showed a magnifier cursor but did nothing when clicked). ‹ › or the ←/→ keys step through that same set of photos, a “3 / 9” counter shows where you are, and Esc, the ×, or clicking the dark background closes it. Dragging a photo to reorder it still works exactly as before. (2) The ✨ Generate & Fill button appeared to freeze. It was not broken — the AI genuinely takes 30–60 seconds to answer (measured 37.5s), and the button just sat on “⏳ Analysing…” saying nothing, so it looked dead. It now counts the seconds out loud (“⏳ Analysing… 24s” and “✍️ Writing… usually 30–60s”) so you can see it is working. More importantly it can no longer get PERMANENTLY stuck: nothing in the chain had a time limit, so one photo whose server never replied, or one hung request, left the button disabled for ever with no way back except reloading the page. Reading photos is now capped at 8 seconds each (30s overall) and the AI call at 3 minutes, and if either runs out the button comes back with a plain-English message telling you what to do.

## v9.3

™️ BRAND NAME NOW PRINTS EXACTLY AS REGISTERED, and 🎞️ EVERY LISTING AUTO-SLIDES ITS PHOTOS. (1) The brand line above the product title was styled ALL-CAPS, which turned the trademark “iINTELLIGENCEi” into “IINTELLIGENCEI” — the two lower-case i’s that make the mark are what got destroyed. The forced upper-casing is gone, so a brand now shows exactly as the seller registered it (the name was always stored correctly — only the display was wrong). (2) Product photos now change by themselves, ONE IMAGE EVERY SECOND — on the product page AND on every listing card across the site (Deals, Featured, New, the main grid and a seller’s store), so a shopper sees all 8 or 9 photos of a product without clicking anything. It is built to stay light: one shared timer for the whole page instead of one per card, only cards actually on screen advance, everything stops while the browser tab is in the background, and hovering a card (or the product-page gallery) holds the picture still so it never slides away from under your pointer. The ‹ › arrows, the “3 / 9” counter, the thumbnails, the ←/→ keys and swipe all still work.

## v9.2

🖼️ FIX: the thumbnail strip under the product photo was cut in half and scrolling did NOT fix it. The photo column is “pinned” so the pictures stay beside the details as you read — but a pinned column that is TALLER than your window stops moving the moment it pins, so its bottom (the row of small photos, and the ❤️ Wishlist / 🔗 Share / 📋 Copy buttons) stayed stuck below the edge of the screen no matter how far you scrolled. It only appeared if you scrolled to the very end of the page. On a laptop with the bookmarks bar and taskbar showing, that is most windows. Now the column stays pinned ONLY while it fully fits on screen; when it does not, it simply scrolls with the page like normal content, so every thumbnail is reachable. Re-checked automatically when you resize the window or pick a variation with its own photos.

## v9.1

🔍 KEYWORDS ARE NOW FULLY VISIBLE. Both keyword boxes — “Extra keywords (optional)” in the ✨ AI panel and ⑦ Backend Search Keywords — were one-line boxes: a long list like “Therali Leaves, Fresh Therali Leaves, Therali Ila, Therali Ela, Therali Leaf, Buy Therali Leaves Online, Kerala Therali…” ran off the right edge and you had to drag sideways to read your own keywords. They now WRAP onto as many lines as needed and the box grows itself as you type, so the whole list is on screen at a glance — when editing a listing, restoring a draft or after ✨ Generate & Fill too. Nothing else changed: the value is still one line (Enter is ignored, a pasted multi-line list becomes spaces), the 200-byte counter, saving and submitting behave exactly as before.

## v9.0

🗑️ “Delete all listings” in My Products. Clears your whole catalogue in one go so you can list afresh, instead of deleting 55 products one by one. You must type DELETE ALL to confirm, and the screen states plainly what goes and what stays: only the LISTINGS are removed — your account, PIN, profile, saved draft, Catalogue Tracker list and every form setting and placeholder remain exactly as they are. Progress is shown listing by listing. Every deleted row is also copied to the “Product Backups” tab in the sheet first, so a catalogue can be brought back.

## v8.9.2

🛡️ A listing can no longer be replaced by accident. Choosing “replace” now opens a second screen that shows BOTH listings side by side — the one being replaced in red, the one you are adding in green — and the red button only works after you tick “yes, these are the same product”. And every edit or overwrite now saves the previous version of the row to a new “Product Backups” tab in the sheet first, so even a mistaken replacement can be copied back.

## v8.9.1

⚠️ IMPORTANT FIX after a listing was lost: the “already listed” dialog showed the title you were SUBMITTING, not the listing it would replace — so “Overwrite” silently destroyed a different product (an Aluminium Food Strainer replaced the Aluminium Bucket). The dialog now names the EXISTING listing in a box, spells out that replacing it loses that listing’s title, photos, price and content, and adds a third choice: “➕ Add as a new product”. A wrong match can no longer force you to overwrite anything — that choice also tells the server to accept it, so nothing gets stuck.

## v8.9

📦 FIX: “Fill stock & pack size” put the WRONG figures on 1 Qty / 2 Qty rows. It matched loosely, so a 2 Qty row could take the 1-pack’s box, “Dog Chain 1 Qty” could pick up an “Invisible Chain” order, and a 7.5 L / 11.5 L bucket listing got the same box on every row. Now the pack quantity AND the capacity (7.5 L vs 11.5 L) must match exactly, a product is never matched to its own carton row, names are compared on the words that actually identify the product (the AI’s marketing words are ignored and rare words count more), EVERY variation option — not just Quantity — goes into the search, and the latest order only wins among equally good matches instead of beating a better one just for being recent. If there is no order or stock row for that exact pack, the cell is now LEFT BLANK and the message says so — no more borrowed figures. Product size, product weight, package size and package weight all come from the latest matching order; stock comes from the Stock Availability app (packed + loose, damaged excluded). iINTELLIGENCEi only.

## v8.8.2

⚠️ FIX: “Already Listed Earlier” wrongly claimed a brand-new product was a repeat of a completely different one — listing an Aluminium Dust Pan asked whether to overwrite the Aluminium Bucket. The check compared whole titles, and the ✨ AI writes the same marketing words into every title (“Rust Free … Metal … Strong Handle for Home Bathroom Kitchen Garden Cleaning Storage”), so two unrelated products looked like the same one. It now compares only the words that actually name the product, and gives more weight to the rare ones — “aluminium” is in a dozen of your listings and proves nothing, “dustpan” or “uruli” identifies the item — plus dimensions (read in any order) and weight. Re-listing the SAME product with a fresh AI title is still caught, and 1 Qty vs 2 Qty are still separate products. Checked against all your live listings: only the two that really are listed twice now raise the prompt.

## v8.8.1

📐 The combinations grid now asks for the PRODUCT size first and the PACKAGE size after it — the same order buyers see in 🔧 Product Details (Product Size, Product Weight, Package Dimensions, Package Weight). Both sets of boxes are ALWAYS on screen for every combination too — the earlier “Add product size per variation” show/hide link is gone, so nothing has to be opened before you can type. Scroll the grid sideways if your screen is narrow.

## v8.8

📏 Buyers now see the SIZE & WEIGHT of the variation they picked. The 🔧 Product Details table always shows four rows, product first: Product Size, Product Weight, Package Dimensions, Package Weight. Choose 2 Qty (or XL) and all four switch to that combination’s own figures, exactly like the price, photos and stock already do. A variation without its own values falls back to the listing’s 📐 Product Dimensions and ⑧ Package Dimensions, and anything the listing has never carried shows “—” instead of a blank or a wrong figure. Works for combination listings and older per-option listings alike. ⚠ For the listing-level sizes to appear on plain (non-variation) products, the Apps Script backend must be re-deployed — it now sends productDimensions/packageDimensions with the storefront and seller feeds. v8.7 —📐 PRODUCT SIZE PER VARIATION. Until now each variation could carry its own packed BOX (Pack L×W×H + Pack Wt), but the item itself was one size for the whole listing — wrong for an XL tee vs an M, or a 2-pack vs a 1-pack. Click “📐 Add product size per variation” above the combinations grid and every row gets its own Product L×W×H and Product Wt (in Apparel mode it is a Size box instead of L×W×H). Leave a row blank and it uses the product’s 📐 Product Dimensions & Weight, exactly like the pack columns. The columns stay hidden until you ask for them (the grid keeps its width), and open by themselves when a listing already has these values — so editing an old listing never loses them. “📦 Fill stock & pack size” now fills the item size per row from the latest order too, “Fill every row at once” has Prod L/W/H/Size/Wt boxes, and legacy per-option listings get the same fields inside “📦 Package & product size (optional)”. v8.6 —📋 Catalogue Tracker now counts pack sizes listed as VARIATIONS. A size like “Achu Murukku Mould … 112 gm each, 2 Qty” that lives as a 2 Qty row inside the 1 Qty listing was still shown as Pending, because the tracker only compared your catalogue against listing TITLES. It now also matches every variation row of every listing, and the Completed list says which variation matched — so your “pending” count reflects what you have really listed.

## v8.5.1

FIX: a product could be listed TWICE. The duplicate check only recognised an EXACT title match, but the ✨ AI rewrites the title every time it runs — so re-listing the same product with fresh AI content looked like a brand-new product and created a second listing. It now recognises the same product even when the title has been re-worded (comparing dimensions, pack quantity, weight and the words in the name), and shows the usual “already listed — Cancel or Overwrite” choice. Different pack sizes (1 Qty vs 2 Qty) are still treated as separate products. Tip: use Overwrite to update the existing listing instead of creating a new one.

## v8.4

Package dimensions now auto-fill from the IBI Order Processing app. The “📦 Fill stock & pack size” button reads the LATEST order for the product and fills the packed box it actually shipped in (Pkg L×W×H + Pkg Wt) — per combination row for a variation product (each pack size gets its own box from its own latest order), or ⑧ Package Dimensions for a single product. It also fills 📐 Product Dimensions & Weight from the same order when blank, so the ✨ AI has what it needs. Only blank boxes are filled — anything you typed is left alone — and the toast names the order date it used. iINTELLIGENCEi only.

## v8.3.2

FIX: the right-hand side of the Add-Product form was being cut off (Enable Variations tick-box, Remove Type, the character counters). The combinations grid had grown wide enough (Variation Title + Pack L×W×H + Pack Wt columns) to push the whole form past the edge of the screen; it now stays inside the form and scrolls sideways within its own box, as intended. Nothing is hidden any more.

## v8.3.1

The ✨ Generate & Fill button is no longer cut off on the right: it now takes its own full-width line whenever the window (or your zoom level) makes the panel narrower than ~1650px, instead of overflowing its card.

## v8.3

⑦ HSN Code now fills itself from IBI’s official HSN/GST master (all 267 products, from IBI_Complete_Product_Master_HSN_GST.xlsx). Just pick or type the product name and the correct HSN appears — no button needed — and the toast shows the GST rate (0 / 3 / 5 / 18%) so you can sanity-check it. It never overwrites an HSN you typed. Leading zeros are preserved exactly (06022010, 08011990…). The Stock Availability app is now only a fallback for HSN, and still the source for Stock counts.

## v8.2

(1) ⑦ HSN Code is now filled from the Stock Availability app together with Stock — but only when that product’s row actually has an HSN, and never when the matched row is a carton/packing box (a carton’s HSN on a product would be a GST error). It never overwrites an HSN you typed yourself. NOTE: only a handful of rows in the Stock app currently have HSN filled in, so add them there to get the most from this. (2) The ✨ Generate & Fill button can no longer be cut off on a narrow or zoomed window — it drops onto its own line instead.

## v8.1

Stock auto-fill from the IBI Stock Availability app. A “📦 Fill stock from Stock app” button now reads the live inventory sheet and fills the Stock figure for you — for a variation product it fills EVERY row, matching each pack size to its own stock row (1 Qty, 2 Qty…). Stock used is packed + loose; damaged units are excluded. It reports which stock-sheet product it matched so you can check it, and matching is fuzzy so it still works when the stock sheet’s product name differs slightly from the listing. Available for the iINTELLIGENCEi account only, since this is IBI’s own internal inventory.

## v8.0

Each variation can have its OWN TITLE. The combinations grid has a new “Variation Title (optional)” column, so a 2-pack can read “… Pack of 2” instead of the 1-pack title. Leave a row blank and it keeps the normal behaviour (product title with the option appended, e.g. “… (Quantity: 2)”). On the product page, choosing a variation now shows that variation’s own title. Saved per variation and restored when you edit the listing.

## v7.9

Package size is now asked in ONE place too. With Variations on, the ⑧ Package Dimensions block is hidden — you set <b>Pack L×W×H</b> and <b>Pack Wt</b> per variation in the grid (a 2-pack really does ship in a bigger box), and “⚡ Fill every row at once” now includes pack size and weight so identical rows are one action. The shipping figure saved for the listing is taken from the first variation row automatically. Turn Variations off and the normal ⑧ block returns.

## v7.8.1

Fixed the Pack L×W×H boxes being too narrow: a decimal value like 12.50 was half cut off. The boxes are wider (66px, centred, spinner arrows removed) and Pack Wt is wider too, so the full number is always visible.

## v7.8

Amazon-style order quantity limits. Add Product now has “Min order qty” and “Max order qty” (both optional — blank means minimum 1 and no maximum), and the product page enforces them: the Qty box opens at your minimum, will not go below it or above your maximum, never lets a buyer order more than the stock on hand, and shows a small “Minimum 2 · Max 10 per order” note beside Qty. Saved in two new sheet columns (24–25) — the Apps Script backend must be re-pasted and redeployed for the limits to be stored.

## v7.7

Package size per variation. The combinations grid now has “Pack L×W×H (cm)” and “Pack Wt (g)” columns, so a 2-pack that ships in a bigger, heavier box can carry its own packed dimensions and weight instead of everything sharing one figure. Leave a row blank and it falls back to the product’s ⑧ Package Dimensions (shown as the faint placeholder). Saved per combination and restored when you edit the listing.

## v7.6

Photos are now asked in ONE place too. When Variations are on, the big ④ Product Images drop-zone is hidden — you upload each variation’s photos in the PHOTO column of the grid, and they automatically become the product’s gallery (first photo of the first variation = main image). Previously the form showed TWO image-upload areas for the same product. Turn Variations off and the normal ④ Product Images uploader returns.

## v7.5.1

The combinations grid now shows price in ONE place only. The “Apply to all: Price / MRP / Stock” boxes that sat right above the grid’s own Price / MRP / Stock columns are collapsed behind a small “⚡ Fill every row at once (optional)” link — tap it only when you have many combinations and want to fill them all in one go.

## v7.5

(1) NOTHING IS LOST ON REFRESH. Your part-finished product is now restored automatically when you come back — including the photos, every field, the ✨ AI panel entries AND the whole ③b Variations section (types, options and the combinations grid with its prices and photos, which used to disappear completely). It restores silently when the form is empty, so it never overwrites work in progress. (2) The single ③ Selling Price / MRP / Stock now disappears the MOMENT you tick Enable Variations — price is asked only in the variation rows, never in two places.

## v7.4

Bigger variation photos you can REORDER BY DRAGGING. Each photo in the combinations grid is now a large 82px tile (was 58px) showing the whole picture, and you can simply DRAG any photo and drop it anywhere in that row to change the order — the photo moves to that position (it does not just swap). The first photo is marked “MAIN” because that is the one buyers see first, so dragging a photo to the front makes it the main image. Bigger × to remove a photo too.

## v7.3

No more uploading the same photos twice. If you have already attached photos to your variation rows (the PHOTO column in the combinations grid), ④ Product Images can be left EMPTY — those photos are used as the product’s gallery automatically when you submit. Also: variation thumbnails are now 58px and show the whole picture in a wider column, so they are easy to see.

## v7.2.3

Combination photos are much easier to see: each thumbnail in the PHOTO column is now 58px (was 36px), shows the WHOLE picture instead of a cropped square, and the column is wider so the photos spread out instead of being squeezed into a narrow strip. The × to remove a photo is bigger too.

## v7.2.2

FIX: the combinations grid (where you enter each variation’s Price / MRP / Stock) was not appearing in v7.2, so there was nowhere to type a price. Hiding the old “Combine axes” tick-box accidentally hid the grid with it — the grid is back, directly under ③b Product Variations.

## v7.2.1

Removed the duplicate “💾 Save Draft” button from the Add-Product header bar (next to Reset / Submit). Only the single floating Save Draft button remains, and the form still auto-saves as you type.

## v7.2

ONE simple way to sell variations, and the price is asked ONCE. Just tick Enable Variations and name your types (e.g. “Quantity” with 1, 2 — or “Quantity” + “Size”): the combinations grid now builds ITSELF automatically, with one row per real variant carrying its own Price / MRP / Stock / photo. The 🧩 “Combine axes” tick-box is gone (it happens on its own), the empty Price/MRP/Stock boxes no longer clutter the option rows, and the single ③ Selling Price / MRP / Stock at the top hides itself whenever the grid is in use — so price is never entered twice. Also fixed the DOUBLE SCROLLBAR: the page behind Seller Central kept its own scrollbar next to the dashboard’s. Existing per-option-priced listings keep working exactly as before when you edit them.

## v7.1

SIMPLER Add-Product form — fewer, clearer choices. (1) No more asking for the price twice: if you set a Price / MRP / Stock on each variation option (e.g. 1 Qty ₹299, 2 Qty ₹499), the top ③ Selling Price / MRP / Stock box now HIDES itself and is filled in for you — the lowest option price becomes the “from ₹” price on the storefront card. Clear the option prices and the single top price comes back. This already worked for 🧩 Combination products; now it works for per-option pricing too. (2) The 🔗 Variation Family (Parent / Child listings) box — an advanced path almost nobody needs — is now COLLAPSED behind “⚙️ Advanced: separate Parent / Child listings”, so the form presents ONE obvious way to sell a product in several versions: ③b Product Variations. Nothing was removed; open the Advanced box if you ever need it.

## v7.0.1

The Seller Central counters (Total Products / Live on Site / Pending Review) now update THE MOMENT you delete a product — previously the deleted item briefly stayed in the counts because the dashboard re-showed its saved copy of the list before the server replied. Pausing or resuming a listing also updates the Live/Pending counts instantly.

## v7.0

Product images now work like a proper carousel. Big ‹ › arrows on the main photo flip through every image, a “3 / 9” counter shows exactly how many photos the product has (so none feel “missing”), the matching thumbnail highlights and scrolls itself into view, and it loops around from the last photo to the first. On a phone you can simply SWIPE left/right on the photo; on a computer the ← and → arrow keys work too. The thumbnail strip now scrolls inside its own box instead of being cut off, so all 9 photos are always reachable. Each combination’s own photo set becomes its own carousel.

## v6.9.9

Seller preview now returns to Seller Central: when you open 👁️ Preview/View from My Products, the top-left button reads “← Back to Seller Central” and clicking it takes you straight back to My Products (previously the only way out dropped you on the storefront and you had to re-open the dashboard by hand). Normal shopper navigation is unchanged.

## v6.9.8

Bigger product images, industry standard: the product-page photo gallery now takes up to 580px (~45% of the page, like Amazon/Flipkart) instead of the old 380px cap, and thumbnails grew from 60px to 74px — the product photo is now the hero of the page. Mobile layout unchanged (already full-width).

## v6.9.7

Policy update across the storefront: returns are now “7 to 10 days easy return & exchange” everywhere (announcement bar, product page, details table, FAQ, storefront cards — replacing the old mixed 14-day/30-day texts), and Cash on Delivery is REMOVED everywhere: the marketplace is 100% Prepaid (announcement bar and product details say so, the COD footer icon is gone, and shipping-label mock tags now read PPD). The checkout was already prepaid-only. The product-page trust line now reads “Secure Payment via Google Pay · 100% authentic” (was “payment via WhatsApp”).

## v6.9.6

Combination products: the product-page TITLE now shows which option is selected — e.g. “…Aroma Leaf (Quantity: 2)” in purple next to the title — so the 1 Qty and 2 Qty views are never identical/confusing. Display-only: the cart, orders and stock still use the listing’s own title.

## v6.9.5

Fixed the “Submit Product for IBI Review” button turning nearly invisible (white text on light grey): after a form reset the button lost its dark background. It now always keeps its dark gradient, dims slightly while disabled/submitting, and brightens on hover.

## v6.9.4

No more accidental photo duplicates on combination/variation rows: adding the same photo file to the same row again is now skipped with a notice (before the photos were visible, re-uploads silently piled up into “+11” duplicates — delete any old extras with the × on each thumbnail). The same hosted photo URL can also never be stored twice on one row.

## v6.9.3

(1) Combination & variation photos are now ALL VISIBLE: every photo you attach to a combination row (or a variation option) shows as its own thumbnail in the Photo column, each with its own × to remove just that one — no more a single tiny thumb hiding the rest behind a “+11”. (2) Smart MRP: type a Selling Price anywhere (top ③, a combination row, or a variation row) and the MRP fills itself as Price × 1.5, rounded to a whole rupee — no decimal points in MRP, ever (typed decimals are rounded off when you leave the box). Manual control kept: type your own MRP and the auto-fill never overwrites it; clear the MRP box to turn auto-fill back on for that row.

## v6.9.2

The ✨ AI panel’s “＋ Add photo for AI” photos are now VISIBLE: each added photo shows as a numbered thumbnail right under the button, with its own × to remove just that one (plus the existing “clear” for all). No more guessing what “3 photos added” actually contains.

## v6.9.1

The ✨ AI “Product name” box is now personal: its type-to-filter suggestions come from YOUR uploaded 📋 Catalogue list (any seller who uploads their Excel sees their own names there); with no upload it offers the IBI master catalogue as before, and you can always just type any name manually — a small hint under the box tells you which list is active.

## v6.9

📋 Catalogue Tracker: a new tab in Seller Central for EVERY seller. Upload your master product-name list as an Excel/CSV file (one name per row) and the dashboard instantly shows which of those products are ✅ COMPLETED (already listed, with the live listing it matched) and which are 🕐 PENDING, with a progress % and a search filter. Matching is smart — it recognises the same product even though listed titles are longer SEO titles (it compares dimensions, pack quantity, weight and name words). Each pending product has a “➕ List now” button that opens Add Product with the name pre-filled for the ✨ AI generator, and “📋 Copy pending list” copies what’s left. Your list is saved on your device per seller account and survives sign-outs; re-upload the file anytime to update it.

## v6.8

✨ AI listing upgrades. (1) The “Product name for the AI” box now offers IBI’s full master catalogue (267 product names with size/weight/qty) as type-to-filter suggestions — same list as the standalone Listing Generator — so listing the catalogue is a pick, not a re-type. (2) The shared AI backend was overhauled today: current Gemini models (2.5-flash), Claude upgraded to Opus 4.8, DeepSeek fixed for its V4 engine (auto-disables its “thinking” mode), and a smarter parser that survives AI formatting quirks — so ✨ Generate & Fill is reliable again on every provider.

## v6.7

Cleaner pricing: no more price in two places. For a COMBINATION product (③b Product Variations → 🧩 Combine), the top ③ Selling Price / MRP / Stock fields are now hidden — you set ONE price, MRP and stock per combination in the grid, and nowhere else. The headline “from ₹…” price shown on the storefront browse card is filled in automatically from the lowest combination price (MRP = the highest, stock = the total). A SINGLE-pack product is unchanged: you set its one price at the top ③ as before. This removes the confusing duplicate price entry for variation products. Front-end only.

## v6.6

Seller Central stays put on refresh + a professional new sign-in page. (1) Refreshing the browser inside Seller Central no longer kicks you back to the storefront — you stay on the exact tab you were on (My Products / Add Product / Orders / Earnings / Profile). The dashboard remembers it is open and which tab is active (sessionStorage `ibi_seller_view`) and restores it on page load; minimising or signing out returns you to the storefront as before. (2) Redesigned the Seller Login page to an industry-standard two-panel layout: a branded benefits panel (reach, AI listing, GST invoices, fast payouts) beside a clean sign-in form with focus states, a show/hide PIN toggle, a collapsible “Forgot your PIN?” helper, a clearer Register call-to-action and a security note. The top-bar “Logged in as” badge now shows only after you sign in.

## v6.5.1

Auto-approval is now limited to the iINTELLIGENCEi seller account only; every other seller still goes through normal IBI review.

## v6.5

Edits go live instantly + temporary auto-approval. (1) Editing an ALREADY-APPROVED listing now updates the storefront IMMEDIATELY — the new price, stock, images or text apply without re-approval and the product no longer disappears into a “pending” queue (previously any edit reset the listing to Pending, so changes like a new price never showed until an admin re-approved). A product the seller has Paused stays paused; only never-approved listings still wait for first review. The seller’s success screen now says “Changes Are Live!” when the edit is live. (2) TEMPORARY: new listings from the iINTELLIGENCEi account are auto-approved and go live instantly (no manual approval step) while its full ~267-product catalogue is being loaded — the success screen shows “Product Is Live!”. Both behaviours are backend changes in IBI_Seller_Backend.gs (editProduct keeps the live status; addProduct auto-approves only sellers matched by AUTO_APPROVE_SELLER_IDS/EMAILS/NAME_MATCH) — the Apps Script must be re-pasted & redeployed for them to take effect. Set AUTO_APPROVE_ENABLED=false to restore normal review for everyone.

## v6.4

Clearer image uploads: when adding a product’s photos, every uploaded image is now shown in a large, responsive tile grid (≈150–190px squares that adapt to your screen) instead of tiny 110px thumbnails — so all your images are visible at once, not just the first. Each photo is shown in FULL (no more cropping — the whole image is fitted on a clean white background exactly as buyers will see it), with a bigger “⭐ MAIN IMAGE” badge on the cover photo, a clear “2 / 5” position counter, and larger ◄ ► reorder / ⭐ set-main / DEL buttons that are easier to tap on a phone. Front-end only — no backend change.

## v6.3.4

Clearer variations guidance: the 🔗 Variation Family box now shows a “Which one do I use?” hint — for one product in different colours/sizes (e.g. a T-shirt), leave it on “Standalone product” and use ③b Product Variations → 🧩 Combine; use a Family only when each variation should be its own separate listing. The 💬 Listing Assistant gained a matching “Variation Family — what is it?” topic explaining the two approaches.

## v6.3.3

Nudged the floating “Save Draft” button down a little so it no longer sits over the ✨ Generate & Fill button (it now floats in the lower-right area, clear of both Generate & Fill above and 💬 Listing help below).

## v6.3.2

Fixed the floating “Save Draft” button overlapping the new “💬 Listing help” button — Save Draft now sits at the right-middle of the screen, clear of the chatbot at the bottom-right.

## v6.3.1

The 💬 Listing Assistant now has a Minimise (–) button next to Close (×). Minimise tucks the chat back to the button but keeps your conversation so you can pick up where you left off; Close clears it and starts fresh next time.

## v6.3

(1) 💬 Listing Assistant: a new built-in help chatbot for sellers. A “💬 Listing help” button appears in Seller Central; tap it for a friendly, step-by-step guide to listing — how to add a product, product images, price/MRP/stock, variations, combinations (Colour × Size × Material), t-shirt/apparel sizes, the ✨ AI generator, HSN & keywords, submitting, and troubleshooting. Tap a topic or type a question; it always works (no internet AI needed). (2) The ✨ AI listing generator is now VARIATION-AWARE: it reads the colours/sizes/materials you added and writes a title that fits ALL of them (instead of locking to one), mentions the options in the description, and seeds them into the keywords. For t-shirts in Apparel mode, if the Size box is blank it now auto-uses your “Size” variation (M, L, XL…) so ✨ Generate no longer stalls.

## v6.2

Apparel-friendly Product Dimensions. The 📐 Product Dimensions & Weight box now has two modes: “📦 Boxed item (L × W × H)” for rigid products (unchanged), and “👕 Apparel / soft (Size + Weight)” for clothing and other soft goods where a Length × Width × Height makes no sense. In apparel mode you enter the Size(s) you sell (e.g. “M, L, XL” or “Free Size”) plus the Weight in grams — no L×W×H needed. The ✨ AI listing generator, the required-field checks, saving and editing all understand both modes (apparel products are stored as “Size: M, L, XL, 220 g”). Boxed products are completely unchanged.

## v6.1

Combination variations, easier to build. (1) The combinations grid now REBUILDS AUTOMATICALLY as you add or type new options — e.g. typing a new colour like “Navy Blue” or adding a size now makes its combinations appear on their own; before, you had to click “Build / refresh combinations” by hand (a step that was easy to miss, so newly typed values seemed to “not come”). (2) Many more one-click quick-fill chips: Colour now includes Navy Blue, Sky/Royal Blue, Maroon, Olive, Teal, Beige, Off White and more; Material/Fabric includes Cotton, Polyester, Linen, Denim, Wool…; new “Fit” (Slim/Regular/Loose/Oversized) and apparel Style options; sizes now include 28–42 and XXXL. (3) Clearer guidance that you can TYPE ANY value — the chips are only shortcuts — and how to add a custom TYPE via “✏️ Custom / Other…”. Front-end only, no backend change.

## v6.0

Combination variations (Color × Size × Material…). In Add/Edit Product → ③b Product Variations, add your axes as before (e.g. a “Color” type with White/Black/Navy, a “Size” type with M/L/XL, a “Material” type with Cotton/Polyester), then tick 🧩 “Combine axes into individual variants”. The app builds every combination (3×3×2 = 18) into a grid where EACH combination gets its OWN Price, MRP, Stock and photo(s) — so one listing can carry every real SKU. On the product page the buyer picks one option per axis (Color, then Size, then Material); the price, stock status and photos update to the exact chosen combination, unavailable combinations grey out, and Add-to-Cart is blocked until a valid combination is selected. The chosen combination (e.g. “White / M / Cotton”) and its own price now flow all the way into the Cart, checkout summary and the order saved to your sheet, so billing is correct per SKU. Any number of axes is supported. Existing standalone products, single-list variations and parent/child variation families are unchanged. Front-end only — no backend change.

## v5.9

Product photos are now saved to Google Drive named after the PRODUCT (e.g. “Coir Brush Floor Cleaning - 1.jpg”, “… - 2.jpg”) instead of an opaque “ibi_product_1784…​.jpg” timestamp — so your Drive “IBI Product Images” folder is easy to browse. The name is taken from the ① Product Title at the moment each photo uploads (Title sits above Images in the form, so it is normally already filled); if the title is still blank when a photo uploads, that file keeps the old timestamp name as a safe fallback. Front-end only — no backend change.

## v5.8

After you submit a Parent or Child in a variation family, the success screen now shows a “🎨 Add another variation to <family>” button — it opens a fresh Add-Product form already in Child mode with the family name & type pre-filled, so building out 1/2/4/6 Qty (or sizes/colours) is a quick loop.

## v5.7

Amazon-style variation families (parent + child listings). Selling the same item in different sizes / quantities / colours / styles / combos? In Add Product pick 🔗 Variation Family → create ONE ⭐ Parent (the cover) then a 🎨 Child listing for each variation. Every child keeps its OWN title, OWN images and OWN price/stock — link them by giving them the SAME family name. Buyers see ONE card on the storefront (“from ₹…”, “N options”); opening it shows a variation picker with every child (photo + label + price), and tapping one shows that child’s full details on the same page. A Parent is a non-buyable cover, so it skips price/MRP/stock/HSN/dimensions. Existing single-listing variations and standalone products are unchanged.

## v5.6

Removed all built-in demo/seed products. The storefront and “My Products” now show ONLY real listings from the seller backend (Google Sheet) — no more placeholder catalogue.

## v5.5

Easier AI listing: the 📐 Product Dimensions & Weight box now sits at the TOP of the Add/Edit Product form (right under the ✨ AI panel), so the size & weight the AI needs are filled before you click Generate — no more scrolling down to find them. And if anything the AI needs is missing (product name, dimensions, weight or a photo), the reason now shows in red RIGHT UNDER the ✨ Generate & Fill button (not just as a quick toast you can miss). Package Dimensions is now step ⑧.

## v5.4

✨ AI Listing Generator now works even when EDITING an existing product or after a page reload. Root cause: your product photos are stored on Google Drive and shown via Drive's drive.google.com/thumbnail address, which blocks the browser from reading the image back for the AI — so on an edit (or reload) the generator saw "no readable photo" and produced nothing. The app now reads that same Drive photo through Google's lh3.googleusercontent.com mirror (which DOES allow it), and uses a direct download-then-read path that also covers Wix, Amazon and ImgBB images. Net result: ✨ Generate & Fill now finds your photo whether you just uploaded it, reloaded the page, or opened an old listing to edit — no need to re-add the photo.

## v5.3

Fixed the ✨ AI Listing Generator not filling the form while creating a new listing. Your uploaded photo is quietly moved to permanent hosting a few seconds after upload; the AI then couldn't re-read that hosted photo (cross-origin blocked), so it reported "Add at least one product photo" and generated nothing. The app now keeps a copy of your photo's image data the moment it uploads, so ✨ Generate & Fill always has a readable image — no more empty results, whether you click straight away or after the upload finishes. Clearer message too if an older product's hosted photo can't be read (just re-add the photo).

## v5.2

My Products: click any product card (or the new 👁️ View button, now on demo/seed products too) to open its full listing exactly as customers see it. Fixed the "Coconut Coir Brush 2 Qty" card — its main image was a dead Wix asset; repointed to a working photo, and the My Products thumbnail now retries enc_avif→enc_auto like the rest of the app. Demo/seed products are now hidden from My Products once you have really listed the same item (close-title match), not just on exact-title match.

## v5.1

Per-variation package size: each variation option (e.g. 1 Qty vs 2 Qty) can now carry its OWN optional package dimensions (L·W·H + weight) via a 📦 collapsible row — blank options fall back to the product's ⑨ Package Dimensions. Optional, per option. v5 — ✨ AI Listing Generator built into Add/Edit Product: one click writes the SEO Title (long), 5 bullet points, Description & backend keywords straight into the form (from the product name, dimensions & photo) — and records the same content to IBI's Google Docs automatically, exactly like the standalone Listing Generator. Asks before overwriting content you already typed.

## v4.19

Social sharing previews: proper Open Graph + Twitter Card tags and a branded 1200×630 link-preview banner (rich previews on WhatsApp, Facebook, X).

## v4.18

Per-variation image galleries: each variation option (e.g. each pack size / colour) can now carry its OWN photo(s). When a buyer picks an option, the product gallery (main image + thumbnails) rebuilds to show ONLY that option's photos; options without photos fall back to the product's full gallery. Sellers can attach MULTIPLE images per option (📷 appends, +N badge, × clears).

## v4.17

Fixed mobile search (full-width row).

## v4.16

Variations shown directly under price.

## v4.15

Mobile fully edge-to-edge.

## v4.14

Data Backup & Restore.
