// ══════════════════════════════════════════════════════════════════════════════
// IBI Marketplace — catalogue snapshot & per-product page generator.
//
// Run by .github/workflows/catalogue-snapshot.yml every 30 minutes (and by hand:
// `node tools/build-catalogue.js`). It:
//   1. fetches the live catalogue from the Apps Script backend (getApprovedProducts)
//   2. writes products.json           — the snapshot the storefront seeds from (~50ms
//                                       from the CDN instead of 2–11s from Apps Script)
//   3. generates /p/<slug>/index.html — one REAL static page per product, with full
//                                       SEO head + JSON-LD Product schema, so every
//                                       product has its own URL Google can rank
//   4. rewrites sitemap.xml           — homepage + every product page
//   5. rewrites the block between <!-- IBI:SSR:START --> and <!-- IBI:SSR:END --> in
//      index.html, so the home page a crawler receives contains the actual product
//      cards (the SPA repaints the grid at runtime; the markers live in the SOURCE)
//   6. writes meta-catalogue-feed.csv   — Meta Commerce Manager product feed (house
//                                       brand only). Commerce Manager fetches it on a
//                                       schedule and keeps the WhatsApp Business
//                                       catalogue in step with the storefront.
//   7. writes google-merchant-feed.xml  — Google Merchant Center feed (free listings),
//                                       house brand only, one item per priced variation.
//
// Design rules (do not break):
//   • Slugs come from the title and are remembered in products.json. If a title is
//     edited, the OLD slug keeps a stub page that points at the new URL, so shared
//     links never die. Deleted products lose their folder and sitemap entry.
//   • NO fabricated data in structured markup — the storefront's cosmetic 4.5 stars
//     and random review counts must never appear in JSON-LD (Google penalises it).
//   • HSN codes and product ids are strings. Never parseInt them.
//   • Everything here must run on bare Node 20 (global fetch, no npm deps).
// ══════════════════════════════════════════════════════════════════════════════
'use strict';
const fs = require('fs');
const path = require('path');
const { ibiCleanText, ibiCleanTitle, ibiCleanBullet, ibiCutAtWord } = require('./ibi-clean.js');   // v20.27

const ROOT   = path.join(__dirname, '..');
const ORIGIN = 'https://www.indiabusinessinternational.online';
const FEED   = 'https://script.google.com/macros/s/AKfycbyJw77dIdd0f2e8UDJIRefW_f07UH_5KWtoAyJ3iA-i6NaZWCXrCLy4t3IY-_vr7sq9/exec?action=getApprovedProducts';
const BRAND  = 'iINTELLIGENCEi';
// Bump when productPage() changes, so every /p/ page is rewritten on the next run
// even if no listing changed (2 = v20.0: variation ?v= links, ProductGroup, policy links).
const PAGE_TEMPLATE = 7;   // 7 = v20.40: Google tag (Google Ads AW-10874268135)
// was: 6   // 6 = v20.27: no MRP/discount, cleaned titles and highlights, "eCommerce from India"

// ── small helpers ─────────────────────────────────────────────────────────────
const esc = s => String(s == null ? '' : s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;').replace(/'/g, '&#39;');

// Same repairs the storefront applies at runtime (ibiNormalizeImgUrl / ibiImgFallback):
// old Google-Drive endpoints no longer serve bytes, and Wix enc_avif can fail to render.
function fixImg(u) {
  u = String(u || '').trim();
  if (!u) return '';
  const m = u.match(/drive\.google\.com\/(?:uc\?(?:[^#]*&)?id=|file\/d\/|open\?id=|thumbnail\?id=)([\w-]{20,})/);
  if (m) return 'https://drive.google.com/thumbnail?id=' + m[1] + '&sz=w1600';
  return u.replace(/\/v1\/fill\/([^/]*),enc_avif([^/]*)\//, '/v1/fill/$1,enc_auto$2/');
}

function imagesOf(p) {
  return [p.img].concat(String(p.additionalImgs || '').split(/[|,]/))
    .map(fixImg).filter(u => /^https?:\/\//i.test(u))
    .filter((u, i, a) => a.indexOf(u) === i);
}

// v20.27: shopper-facing text of a listing, cleaned (slugs and the Sheet keep the raw text).
const cTitle = p => ibiCleanTitle(p.title, p.category);
const cDesc  = p => ibiCleanText(p.description);
const cBullets = p => String(p.bullets || '').split('|').map(b => ibiCleanBullet(b.trim())).filter(Boolean);

// ── Meta / WhatsApp Business catalogue feed ──────────────────────────────────
// Meta Commerce Manager "scheduled data feed" layout (CSV, one row per item):
// https://www.facebook.com/business/help/120325381656392 — required columns are
// id, title, description, availability, condition, price, link, image_link, brand.
// Rules (do not break):
//   • HOUSE BRAND ONLY — other sellers' listings never reach IBI's WhatsApp catalogue.
//   • A variation product is ONE row at the price the storefront card shows; the
//     buyer picks the colour / pack size on the product page the row links to.
//   • Out-of-stock stays listed as "out of stock" (never dropped) so an item a
//     customer shared on WhatsApp keeps working; a row needs a price and a photo
//     or Meta rejects it, so those are skipped and counted in the log.
//   • DETERMINISTIC — no timestamps — so the file changes only when a listing does.
const HOUSE_SELLER = 'IINTELLIGENCEI';
const FEED_FILE    = 'meta-catalogue-feed.csv';
const FEED_COLS    = ['id','title','description','availability','condition','price','sale_price',
                      'link','image_link','additional_image_link','brand','product_type'];

function csvCell(v) {
  v = String(v == null ? '' : v);
  return /[",\r\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v;
}
function plainText(s, max) {
  s = String(s == null ? '' : s)
    .replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/\s+/g, ' ').trim();
  return s.length > max ? s.slice(0, max - 1).trimEnd() + '…' : s;
}
function isHouseBrand(p) {
  return String(p.sellerId || '').toUpperCase() === HOUSE_SELLER ||
         String(p.brand || '').toLowerCase() === BRAND.toLowerCase();
}
function metaFeed(list, slugs) {
  let skipped = 0;
  const rows = [];
  list.filter(isHouseBrand).forEach(p => {
    const imgs  = imagesOf(p);
    const pr    = pricing(p);                 // same price/stock roll-up the product page uses
    const price = pr.min || 0, mrp = pr.mrp || 0;
    if (!(price > 0) || !imgs[0]) { skipped++; return; }
    const bullets = cBullets(p).join(' • ');
    const desc = plainText([cDesc(p), bullets].filter(Boolean).join(' '), 5000) || plainText(cTitle(p), 200);
    rows.push([
      p.productId,
      plainText(cTitle(p), 200),
      desc,
      pr.inStock ? 'in stock' : 'out of stock',
      'new',
      price.toFixed(2) + ' INR',                          // v20.27: price = what the buyer pays; no struck-through MRP (same as the Google feed and the pages)
      '',
      ORIGIN + '/p/' + slugs[String(p.productId)] + '/',
      imgs[0],
      imgs.slice(1, 11).join(','),                        // Meta: comma-separated, max 10 extra
      p.brand || BRAND,
      String(p.category || ''),
    ].map(csvCell).join(','));
  });
  return { csv: FEED_COLS.join(',') + '\n' + rows.join('\n') + '\n', count: rows.length, skipped };
}

// ── Google Merchant Center feed (free listings + Shopping) ───────────────────
// RSS 2.0 with the g: namespace — https://support.google.com/merchants/answer/7052112
// Merchant Center → Products → Feeds → "Scheduled fetch" of ORIGIN/google-merchant-feed.xml.
// Rules (do not break):
//   • HOUSE BRAND ONLY, same as the Meta feed.
//   • price = what the buyer pays (the product page price). No sale_price: Google lets a
//     struck-through price show only if the item really sold at it, and MRP is not that.
//   • A listing whose variations cost different amounts becomes one item PER variation
//     (item_group_id = productId) linking to /p/<slug>/?v=<n>, which preselects that row
//     and price; the page's ProductGroup JSON-LD carries the same variant prices.
//   • Images: drive.google.com's robots.txt blocks every crawler from /thumbnail, so
//     Google could never fetch them — the same file is served from lh3.googleusercontent.com.
//   • Shipping is free across India (the storefront promise); identifier_exists = no
//     (house-brand goods carry no GTIN). Return policy is set once in Merchant Center.
//   • DETERMINISTIC — no timestamps.
const GFEED_FILE = 'google-merchant-feed.xml';
const xmlEsc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
  .replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;')
  .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '');
function gImg(u) {
  const m = String(u || '').match(/drive\.google\.com\/thumbnail\?id=([\w-]{20,})/);
  return m ? 'https://lh3.googleusercontent.com/d/' + m[1] + '=w1600' : u;
}
// Variations the feed and the page treat as separate items: enabled, priced, and the
// listing really has more than one price (single-price option lists stay one item).
function priceVariants(p) {
  const v = parseVariations(p);
  if (!v.matrix) return [];
  const rows = (v.matrix.combos || []).map((c, i) => ({ c, i }))
    .filter(x => x.c && x.c.on !== 0 && parseFloat(x.c.price) > 0);
  return new Set(rows.map(x => parseFloat(x.c.price))).size > 1 ? rows : [];
}
function variantAxes(p) {
  const v = parseVariations(p);
  return ((v.matrix && v.matrix.axes) || []).map(a => String(a && a.name || '').toLowerCase());
}
/* Returns policy, row "Size or fit (clothing, footwear)": 7 days, buyer pays the return.
   Merchant Center holds that as the return policy exception "clothing-footwear"; every
   other product stays on the account policy (returns for damaged or defective items).
   Only wearable items with a size get the label: tools and accessories filed under a
   clothing department (cobbler awl, scrunchies) do not. */
const WEARABLE_RE = /\b(t-?shirts?|shirts?|polo|kurtas?|kurtis?|sarees?|dhotis?|lungis?|dress(es)?|trousers?|pants|jeans|shorts|shoes?|sandals?|slippers?)\b/i;
const NOT_WEARABLE_RE = /\b(tools?|awl|needles?|stitching|repair|scrunchies?)\b/i;
function returnPolicyLabel(p) {
  if (!/^clothing/i.test(String(p.category || ''))) return '';
  const title = String(p.title || '');
  if (NOT_WEARABLE_RE.test(title)) return '';
  return (variantAxes(p).includes('size') || WEARABLE_RE.test(title)) ? 'clothing-footwear' : '';
}
function googleFeed(list, slugs) {
  let skipped = 0;
  const items = [];
  const tag = (k, v) => (v === '' || v == null) ? '' : '<g:' + k + '>' + xmlEsc(v) + '</g:' + k + '>';
  list.filter(isHouseBrand).forEach(p => {
    const imgs = imagesOf(p).map(gImg);
    const bullets = cBullets(p).join(' • ');
    const desc = plainText([cDesc(p), bullets].filter(Boolean).join(' '), 5000) || plainText(cTitle(p), 150);
    const link = ORIGIN + '/p/' + slugs[String(p.productId)] + '/';
    const one = (id, title, price, inStock, pics, url, extra) => {
      if (!(price > 0) || !pics[0]) { skipped++; return; }
      items.push('<item>' + tag('id', id) + '<title>' + xmlEsc(plainText(title, 150)) + '</title>' +
        '<description>' + xmlEsc(desc) + '</description><link>' + xmlEsc(url) + '</link>' +
        tag('image_link', pics[0]) + pics.slice(1, 11).map(u => tag('additional_image_link', u)).join('') +
        tag('availability', inStock ? 'in_stock' : 'out_of_stock') + tag('price', price.toFixed(2) + ' INR') +
        tag('condition', 'new') + tag('brand', p.brand || BRAND) + tag('identifier_exists', 'no') +
        tag('product_type', String(p.category || '')) + tag('return_policy_label', returnPolicyLabel(p)) + (extra || '') +
        '<g:shipping>' + tag('country', 'IN') + tag('price', '0.00 INR') + '</g:shipping></item>');
    };
    const vars = priceVariants(p);
    if (!vars.length) {
      const pr = pricing(p);
      one(p.productId, cTitle(p), pr.min || 0, pr.inStock, imgs, link, '');
      return;
    }
    const axes = variantAxes(p);
    vars.forEach(({ c, i }) => {
      const own = String(c.imgs || '').split(/[|,]/).map(fixImg).filter(u => /^https?:\/\//i.test(u)).map(gImg);
      const opts = (c.opts || []).map(String);
      let extra = tag('item_group_id', p.productId);
      axes.forEach((a, k) => {
        if (/^colou?r$/.test(a)) extra += tag('color', opts[k]);
        else if (/^size$/.test(a)) extra += tag('size', opts[k]);
      });
      const stock = c.stock !== undefined && c.stock !== '' ? (parseInt(c.stock, 10) || 0) > 0 : pricing(p).inStock;
      one(p.productId + '-' + i, ibiCleanTitle(c.title || (p.title + ' — ' + opts.join(' / ')), p.category), parseFloat(c.price), stock,
          own.length ? own : imgs, link + '?v=' + i, extra);
    });
  });
  const xml = '<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">\n<channel>\n' +
    '<title>IBI eCommerce Marketplace — ' + BRAND + '</title>\n<link>' + ORIGIN + '/</link>\n' +
    '<description>' + BRAND + ' products sold on IBI eCommerce Marketplace — free delivery across India</description>\n' +
    items.join('\n') + '\n</channel>\n</rss>\n';
  return { xml, count: items.length, skipped };
}

// ⚠ Keep IDENTICAL to ibiProductSlug() in index.html — the storefront builds share
// links with its copy and they must land on the pages this file generates.
function slugOf(title) {
  let s = String(title || '')
    .replace(/^iINTELLIGENCEi\s+/i, '')
    .toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '')
    .replace(/&/g, ' and ').replace(/[×x]/g, 'x')
    .replace(/[^a-z0-9]+/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '');
  if (s.length > 80) s = s.slice(0, 80).replace(/-[^-]*$/, '');
  return s || 'product';
}

function parseVariations(p) {
  try {
    const v = JSON.parse(p.variations || '[]');
    if (v && !Array.isArray(v) && v._matrix) return { matrix: v };
    if (Array.isArray(v) && v.length) return { flat: v };
  } catch (e) {}
  return {};
}

// Price / stock across the whole listing (matrix combos override the base cells).
function pricing(p) {
  const v = parseVariations(p);
  let prices = [], stock = 0, best = null;
  if (v.matrix) {
    (v.matrix.combos || []).forEach(c => {
      if (!c || c.on === 0) return;
      const pr = parseFloat(c.price);
      if (pr > 0) { prices.push(pr); if (!best || pr < parseFloat(best.price)) best = c; }
      stock += parseInt(c.stock, 10) || 0;
    });
  }
  if (!prices.length) prices = [parseFloat(p.price) || 0];
  if (!stock) stock = parseInt(p.stock, 10) || 0;
  return {
    min: Math.min.apply(null, prices),
    max: Math.max.apply(null, prices),
    mrp: best ? (parseFloat(best.mrp) || 0) : (parseFloat(p.mrp) || 0),
    inStock: stock > 0,
  };
}

// ── page template ─────────────────────────────────────────────────────────────
function productPage(p, slug) {
  const imgs   = imagesOf(p);
  const pr     = pricing(p);
  const v      = parseVariations(p);
  const url    = ORIGIN + '/p/' + slug + '/';
  const title  = cTitle(p).replace(/^iINTELLIGENCEi\s+/i, '');
  const desc   = cDesc(p).replace(/\s+/g, ' ').trim();
  const metaD  = (desc || title).slice(0, 155);
  const bullets = cBullets(p);
  const priceTxt = pr.min === pr.max ? '₹' + pr.min : 'From ₹' + pr.min;
  // v20.27: no struck-through MRP or "% off" on the pages - the MRP is our own 1.5x rule, never a price we charged.

  // JSON-LD Product — real data only; no ratings (the storefront's stars are cosmetic).
  const ld = {
    '@context': 'https://schema.org', '@type': 'Product',
    name: title, image: imgs, description: desc || title,
    sku: String(p.productId || ''), brand: { '@type': 'Brand', name: p.brand || BRAND },
    offers: {
      '@type': pr.min === pr.max ? 'Offer' : 'AggregateOffer',
      url: url, priceCurrency: 'INR',
      availability: 'https://schema.org/' + (pr.inStock ? 'InStock' : 'OutOfStock'),
    },
  };
  // v20.48: the seller's search keywords (Bulk Text tab), as schema.org keywords.
  const kw = String(p.tags || '').split(/\s*[,;|\n]\s*/).map(x => x.trim()).filter(Boolean).join(', ');
  if (kw) ld.keywords = kw;
  if (pr.min === pr.max) ld.offers.price = String(pr.min);
  else { ld.offers.lowPrice = String(pr.min); ld.offers.highPrice = String(pr.max); ld.offers.offerCount = undefined; }
  // Variations at different prices → ProductGroup with one Product per variation, each at its own
  // ?v=<n> address and price — the same items and prices as google-merchant-feed.xml.
  const pv = priceVariants(p);
  let ldMain = ld;
  if (pv.length) {
    ldMain = {
      '@context': 'https://schema.org', '@type': 'ProductGroup', name: title, image: imgs, description: desc || title,
      productGroupID: String(p.productId || ''), brand: { '@type': 'Brand', name: p.brand || BRAND }, url: url, keywords: kw || undefined,
      hasVariant: pv.map(({ c, i }) => ({
        '@type': 'Product', sku: String(p.productId) + '-' + i, name: ibiCleanTitle(c.title || title, p.category),
        image: (String(c.imgs || '').split(/[|,]/).map(fixImg).filter(u => /^https?:\/\//i.test(u))[0]) || imgs[0],
        offers: { '@type': 'Offer', url: url + '?v=' + i, price: String(parseFloat(c.price)), priceCurrency: 'INR',
          availability: 'https://schema.org/' + ((c.stock === undefined || c.stock === '' ? pr.inStock : (parseInt(c.stock, 10) || 0) > 0) ? 'InStock' : 'OutOfStock') },
      })),
    };
  }

  const crumbs = {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'IBI Marketplace', item: ORIGIN + '/' },
      { '@type': 'ListItem', position: 2, name: title, item: url },
    ],
  };

  let variantRows = '';
  if (v.matrix && (v.matrix.combos || []).some(c => c && c.on !== 0)) {
    variantRows = '<h2>Available options</h2><table class="vt"><tr><th>Option</th><th>Price</th></tr>' +
      v.matrix.combos.map((c, i) => (!c || c.on === 0) ? '' :
        '<tr id="v' + i + '" data-price="' + esc(c.price || p.price) + '"><td>' +
        esc(ibiCleanTitle(c.title || (c.opts || []).join(' / '), p.category)) + '</td><td>₹' + esc(c.price || p.price) +
        '</td></tr>').join('') + '</table>' +
      // ?v=<n> (the Google feed's link for one variation) → that row is selected and its price shown.
      '<script>(function(){var m=location.search.match(/[?&]v=(\\d+)/),r=m&&document.getElementById("v"+m[1]);if(!r)return;' +
      'r.className="sel";var e=document.querySelector(".price"),pr=r.getAttribute("data-price");' +
      'if(e&&pr)e.innerHTML="\u20b9"+pr;})();</script>';
  }

  const dims = [];
  if (p.productDimensions) dims.push(['Product size', p.productDimensions]);
  if (p.packageDimensions) dims.push(['Package size', p.packageDimensions]);

  return '<!DOCTYPE html>\n<html lang="en">\n<head>\n<meta charset="UTF-8">\n<meta name="viewport" content="width=device-width, initial-scale=1.0">\n' +
    '<title>' + esc(ibiCutAtWord(title, 60)) + ' — ' + BRAND + ' | IBI Marketplace</title>\n' +
    '<meta name="description" content="' + esc(metaD) + '">\n' +
    '<link rel="canonical" href="' + url + '">\n' +
    '<meta property="og:type" content="product"><meta property="og:title" content="' + esc(ibiCutAtWord(title, 70)) + '">' +
    '<meta property="og:description" content="' + esc(metaD) + '">' +
    (imgs[0] ? '<meta property="og:image" content="' + esc(imgs[0]) + '">' : '') +
    '<meta property="og:url" content="' + url + '"><meta property="og:site_name" content="IBI Marketplace">\n' +
    '<meta name="twitter:card" content="summary_large_image">\n' +
    '<link href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;700;900&family=Roboto+Condensed:wght@700&display=swap" rel="stylesheet">\n' +
    '<script type="application/ld+json">' + JSON.stringify(ldMain) + '</script>\n' +
    '<script type="application/ld+json">' + JSON.stringify(crumbs) + '</script>\n' +
    '<style>\n' +
    'body{margin:0;font-family:system-ui,Segoe UI,Roboto,sans-serif;color:#131921;background:#fff}\n' +
    '.top{background:#131921;color:#fff;padding:12px 20px;font-weight:800}.top a{color:#fff;text-decoration:none}\n' +
    '.wrap{max-width:960px;margin:0 auto;padding:20px}\n' +
    '.crumb{font-size:13px;color:#666;margin-bottom:12px}.crumb a{color:#0098c9;text-decoration:none}\n' +
    'h1{font-size:24px;line-height:1.35;margin:0 0 10px}\n' +
    '.gal{display:flex;gap:10px;flex-wrap:wrap;margin:14px 0}.gal img{width:170px;height:170px;object-fit:contain;border:1px solid #eee;border-radius:10px;background:#fff}\n' +
    '.price{font-size:26px;font-weight:900;color:#131921}.mrp{color:#888;text-decoration:line-through;font-weight:400}\n' +
    '.off{color:#16a34a;font-weight:800;font-size:15px;margin-left:8px}\n' +
    '.stock{display:inline-block;margin:8px 0;padding:4px 12px;border-radius:20px;font-size:13px;font-weight:700}\n' +
    '.in{background:#dcfce7;color:#166534}.out{background:#fee2e2;color:#b91c1c}\n' +
    '.cta{display:inline-block;margin:16px 12px 16px 0;padding:13px 30px;background:#f97316;color:#fff;border-radius:10px;font-weight:800;text-decoration:none;font-size:16px}\n' +
    '.cta.alt{background:#fff;color:#131921;border:1.5px solid #ccc}\n' +
    'h2{font-size:17px;margin:22px 0 8px}ul{padding-left:20px}li{margin:6px 0;line-height:1.5}\n' +
    'p.d{line-height:1.65;color:#333}\n' +
    '.vt{border-collapse:collapse;width:100%;max-width:560px}.vt td,.vt th{border:1px solid #e5e7eb;padding:8px 12px;font-size:14px;text-align:left}\n' +
    '.vt tr.sel td{background:#fff7ed;font-weight:700;border-color:#f97316}\n' +
    '.ship{font-size:14px;color:#333;margin:4px 0 0;line-height:1.6}.ship a{color:#0098c9}\n' +
    '.foot{margin-top:36px;padding:18px 20px;background:#131921;color:#bbb;font-size:13px;text-align:center}.foot a{color:#4dd0ff}\n' +
    '/* v20.9 look: Sea Blue + black + IBI colour stripe, same as the storefront */\n' +
    'body{font-family:Roboto,system-ui,Segoe UI,sans-serif;font-size:16px;background:#F5F6F8;color:#0A0D12}\n' +
    '.top{position:relative;padding:16px 20px 14px;background:radial-gradient(120% 200% at 100% 0%,#0B4F73 0%,#072B40 40%,#0A0D12 75%);font-family:\'Roboto Condensed\',Roboto,sans-serif;font-size:18px;letter-spacing:.3px}\n' +
    '.top:before,.foot:before{content:"";position:absolute;left:0;right:0;top:0;height:4px;background:linear-gradient(90deg,#E11D74 0 16.6%,#006994 16.6% 33.3%,#15803D 33.3% 50%,#C98A00 50% 66.6%,#7C3AED 66.6% 83.3%,#E4572E 83.3%)}\n' +
    '.wrap{max-width:1100px;background:#fff;border:1px solid #E4E7EB;border-radius:18px;margin:18px auto;padding:22px}\n' +
    'h1{font-family:\'Roboto Condensed\',Roboto,sans-serif;font-size:27px;line-height:1.25}h2{color:#006994;font-family:\'Roboto Condensed\',Roboto,sans-serif;font-size:20px}\n' +
    '.crumb a,.ship a{color:#006994}.gal img{border-radius:14px;border-color:#E4E7EB;background:#EEF0F3}\n' +
    '.price{font-size:30px;font-variant-numeric:tabular-nums}.off{color:#15803D}\n' +
    '.cta{background:#006994;border-radius:12px}.cta:hover{background:#00547A}.cta.alt{background:#0A0D12;color:#fff;border-color:#0A0D12}\n' +
    '.vt tr.sel td{background:#E3F3FA;border-color:#006994}\n' +
    '.foot{position:relative;background:#0A0D12;color:#9AA4B2;padding-top:22px}.foot a{color:#00C5FF}\n' +
    '@media(max-width:640px){.wrap{margin:0;border-radius:0;border-left:0;border-right:0;padding:14px 10px}h1{font-size:22px}.gal img{width:calc(50% - 5px);height:auto;aspect-ratio:1}}\n' +
    '</style>\n' +
    '<script>!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version="2.0";n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,"script","https://connect.facebook.net/en_US/fbevents.js");' +
    'fbq("init","1032825588961100");fbq("track","PageView");' +
    '(function(){var k="ibi_vc_' + esc(p.productId || '') + '",seen=false;try{seen=!!sessionStorage.getItem(k);sessionStorage.setItem(k,"1");}catch(e){}' +
    'if(!seen)fbq("track","ViewContent",{content_ids:["' + esc(p.productId || '') + '"],content_type:"product",value:' + (Number(pr.min) || 0) + ',currency:"INR"});})();</script>\n' +
    '<script async src="https://www.googletagmanager.com/gtag/js?id=AW-10874268135"></script>\n' +
    '<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag("js",new Date());gtag("config","AW-10874268135");</script>\n' +
    '</head>\n<body>\n' +
    '<div class="top"><a href="/">🛍️ IBI Marketplace — India Business International</a></div>\n' +
    '<div class="wrap">\n' +
    '<div class="crumb"><a href="/">All Products</a> › ' + esc(title.slice(0, 60)) + '</div>\n' +
    '<h1>' + esc(title) + '</h1>\n' +
    '<div class="gal">' + imgs.slice(0, 8).map((u, i) =>
      '<img src="' + esc(u) + '" alt="' + esc(title.slice(0, 60)) + (imgs.length > 1 ? ' — photo ' + (i + 1) : '') + '"' +
      (i ? ' loading="lazy" decoding="async"' : '') + '>').join('') + '</div>\n' +
    '<div class="price">' + esc(priceTxt) + '</div>\n' +
    '<span class="stock ' + (pr.inStock ? 'in">✓ In stock' : 'out">Out of stock') + '</span><br>\n' +
    '<p class="ship">🚚 Free delivery across India · dispatched in 1–2 working days · <a href="/shipping-policy.html">Shipping</a> · ' +
    '↩️ 7-day returns for ' + (returnPolicyLabel(p) ? 'size or fit, ' : '') + 'damaged or wrong items · <a href="/returns-policy.html">Returns &amp; refunds</a> · 🔒 Prepaid: UPI, cards, net banking</p>\n' +
    '<a class="cta" href="/?p=' + encodeURIComponent(p.productId || '') + '">🛒 Buy on IBI Marketplace</a>' +
    '<a class="cta alt" href="/">Browse all products</a>\n' +
    (desc ? '<h2>About this item</h2><p class="d">' + esc(desc) + '</p>' : '') +
    (bullets.length ? '<h2>Highlights</h2><ul>' + bullets.map(b => '<li>' + esc(b) + '</li>').join('') + '</ul>' : '') +
    variantRows +
    (dims.length ? '<h2>Details</h2><table class="vt">' + dims.map(d =>
      '<tr><th>' + esc(d[0]) + '</th><td>' + esc(d[1]) + '</td></tr>').join('') + '</table>' : '') +
    '\n</div>\n' +
    '<div class="foot">' + BRAND + ' · Kanyakumari, Tamil Nadu · <a href="/">indiabusinessinternational.online</a> — eCommerce from India<br>' +
    '<a href="/shipping-policy.html">Shipping policy</a> · <a href="/returns-policy.html">Returns &amp; refunds</a> · <a href="/privacy-policy.html">Privacy</a> · <a href="/terms.html">Terms of Use</a> · <a href="/about.html">About Us</a> · <a href="/contact.html">Contact Us</a> · ' +
    'Customer care <a href="tel:+918939414799">+91 8939414799</a></div>\n' +
    '</body>\n</html>\n';
}

// A renamed product keeps its old address: tiny stub that sends people (and link
// equity, via the canonical) to the new URL.
function redirectStub(oldSlug, newSlug) {
  const to = ORIGIN + '/p/' + newSlug + '/';
  return '<!DOCTYPE html>\n<html lang="en">\n<head>\n<meta charset="UTF-8">\n' +
    '<title>Moved — IBI Marketplace</title>\n' +
    '<link rel="canonical" href="' + to + '">\n' +
    '<meta http-equiv="refresh" content="0;url=' + to + '">\n' +
    '</head>\n<body><p>This product has moved to <a href="' + to + '">' + to + '</a>.</p></body>\n</html>\n';
}

// Home-grid card used in the pre-rendered block. Plain anchors — crawlable with no JS —
// styled by the classes index.html already defines. The SPA repaints over them at runtime.
function ssrCard(p, slug) {
  const imgs = imagesOf(p);
  const pr = pricing(p);
  const title = cTitle(p).replace(/^iINTELLIGENCEi\s+/i, '');
  return '<a class="product-card ibi-ssr-card" href="/p/' + slug + '/" style="text-decoration:none;color:inherit;display:block;">' +
    '<div class="product-img-wrap">' +
    (imgs[0] ? '<img src="' + esc(imgs[0]) + '" alt="' + esc(ibiCutAtWord(title, 70)) + '" loading="lazy" decoding="async" style="width:100%;height:100%;object-fit:cover;display:block;">' : '') +
    '</div><div class="product-info"><div class="product-brand">' + esc(p.brand || BRAND) + '</div>' +
    '<h3 class="product-title">' + esc(ibiCutAtWord(title, 90)) + '</h3>' +
    '<div class="product-price"><span class="price-now">₹' + pr.min + '</span></div></div></a>';
}

// ── main ──────────────────────────────────────────────────────────────────────
(async function main() {
  console.log('fetching catalogue…');
  let feed = null;
  for (let attempt = 1; attempt <= 3 && !feed; attempt++) {
    try {
      const res = await fetch(FEED, { redirect: 'follow' });
      const j = await res.json();
      if (j && j.success && Array.isArray(j.products)) feed = j.products;
    } catch (e) { console.log('  attempt ' + attempt + ' failed: ' + e.message); }
    if (!feed && attempt < 3) await new Promise(r => setTimeout(r, attempt * 3000));
  }
  if (!feed) { console.error('catalogue unreachable after 3 attempts — leaving everything as it is'); process.exit(1); }
  console.log('  ' + feed.length + ' approved products');

  // Seller's arrangement: sortOrder >= 1 first (ascending), unarranged after, feed order.
  const list = feed.map((p, i) => ({ p, i, r: (parseInt(p.sortOrder, 10) || 0) >= 1 ? parseInt(p.sortOrder, 10) : Number.MAX_SAFE_INTEGER }))
    .sort((a, b) => (a.r - b.r) || (a.i - b.i)).map(x => x.p);

  // Previous snapshot → old slugs + accumulated redirects.
  let prev = {};
  try { prev = JSON.parse(fs.readFileSync(path.join(ROOT, 'products.json'), 'utf8')); } catch (e) {}
  const redirects = Object.assign({}, prev.redirects || {});

  // Assign slugs (unique; keyed by productId so a re-run is stable).
  const slugs = {}, used = new Set(Object.keys(redirects));
  list.forEach(p => {
    let s = slugOf(p.title), n = 2;
    while (used.has(s) && !(slugs[p.productId] === s)) s = slugOf(p.title) + '-' + (n++);
    used.add(s); slugs[String(p.productId)] = s;
  });

  // A title edit moved the product to a new slug → remember the old one as a redirect.
  Object.entries(prev.slugs || {}).forEach(([pid, oldSlug]) => {
    const now = slugs[pid];
    if (now && now !== oldSlug) redirects[oldSlug] = now;
  });
  // Never redirect a slug that is in live use again.
  Object.keys(redirects).forEach(s => { if (Object.values(slugs).includes(s)) delete redirects[s]; });

  // ── Meta / WhatsApp catalogue feed (before the unchanged-check: it has no
  //    timestamp, so rewriting it only when its bytes differ costs nothing) ──
  const mfeed = metaFeed(list, slugs);
  const feedPath = path.join(ROOT, FEED_FILE);
  let prevFeed = '';
  try { prevFeed = fs.readFileSync(feedPath, 'utf8'); } catch (e) {}
  if (mfeed.csv !== prevFeed) {
    fs.writeFileSync(feedPath, mfeed.csv, "utf8");
    console.log('  wrote ' + FEED_FILE + ': ' + mfeed.count + " items" + (mfeed.skipped ? " (" + mfeed.skipped + ' skipped: no price or photo)' : ''));
  }

  const gfeed = googleFeed(list, slugs);
  const gPath = path.join(ROOT, GFEED_FILE);
  let prevG = '';
  try { prevG = fs.readFileSync(gPath, 'utf8'); } catch (e) {}
  if (gfeed.xml !== prevG) {
    fs.writeFileSync(gPath, gfeed.xml, 'utf8');
    console.log('  wrote ' + GFEED_FILE + ': ' + gfeed.count + ' items' + (gfeed.skipped ? ' (' + gfeed.skipped + ' skipped: no price or photo)' : ''));
  }

  // Nothing actually changed? Then write NOTHING. products.json carries a generatedAt
  // stamp, so without this check every half-hourly run would produce a fresh timestamp,
  // a commit and a full Pages redeploy — 48 empty deploys a day.
  const core = JSON.stringify({ slugs, redirects, products: list });
  const prevCore = JSON.stringify({ slugs: prev.slugs || {}, redirects: prev.redirects || {}, products: prev.products || [] });
  if (core === prevCore && prev.pageTemplate === PAGE_TEMPLATE && fs.existsSync(path.join(ROOT, 'p'))) {
    console.log('catalogue unchanged — nothing to write');
    return;
  }

  // ── write /p/ pages ──
  const pDir = path.join(ROOT, 'p');
  fs.rmSync(pDir, { recursive: true, force: true });
  list.forEach(p => {
    const slug = slugs[String(p.productId)];
    const dir = path.join(pDir, slug);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, 'index.html'), productPage(p, slug), 'utf8');
  });
  Object.entries(redirects).forEach(([oldSlug, newSlug]) => {
    const dir = path.join(pDir, oldSlug);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, 'index.html'), redirectStub(oldSlug, newSlug), 'utf8');
  });
  console.log('  wrote ' + list.length + ' product pages + ' + Object.keys(redirects).length + ' redirect stub(s)');

  // ── products.json ──
  fs.writeFileSync(path.join(ROOT, 'products.json'), JSON.stringify({
    generatedAt: new Date().toISOString(),
    pageTemplate: PAGE_TEMPLATE,
    count: list.length,
    slugs: slugs,
    redirects: redirects,
    products: list,
  }), 'utf8');

  // ── sitemap.xml ──
  const today = new Date().toISOString().slice(0, 10);
  const urls = [{ loc: ORIGIN + '/', pri: '1.0', freq: 'daily' }]
    .concat(['/software/', '/ebooks/'].map(p => ({ loc: ORIGIN + p, pri: '0.7', freq: 'weekly' })))   // v20.26: the Software and eBooks pages
    .concat(list.map(p => ({ loc: ORIGIN + '/p/' + slugs[String(p.productId)] + '/', pri: '0.8', freq: 'weekly' })))
    .concat(['shipping-policy', 'returns-policy', 'privacy-policy', 'terms', 'about', 'contact'].map(n => ({ loc: ORIGIN + '/' + n + '.html', pri: '0.3', freq: 'yearly' })));
  fs.writeFileSync(path.join(ROOT, 'sitemap.xml'),
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    urls.map(u => '  <url><loc>' + u.loc + '</loc><lastmod>' + today + '</lastmod><changefreq>' + u.freq + '</changefreq><priority>' + u.pri + '</priority></url>').join('\n') +
    '\n</urlset>\n', 'utf8');

  // ── pre-rendered grid + ItemList inside index.html's marker block ──
  const idx = path.join(ROOT, 'index.html');
  const src = fs.readFileSync(idx, 'utf8');
  const S = '<!-- IBI:SSR:START -->', E = '<!-- IBI:SSR:END -->';
  const si = src.indexOf(S), ei = src.indexOf(E);
  if (si < 0 || ei < 0) { console.error('SSR markers missing in index.html — grid not pre-rendered'); process.exit(1); }
  // The app groups the grid by material family (Coconut & Coir, Palmyrah,
  // Aluminium …). Order the pre-rendered block the same way, or the first paint
  // shows the feed order and visibly reshuffles a moment later.
  // ⚠ MIRROR of IBI_PRODUCT_GROUPS / IBI_GROUP_RULES in index.html — both come
  // from the Category column of IBI_Complete_Product_Master_HSN_GST.xlsx. Keep
  // the two in step; a drift only costs a reshuffle on load, never correctness.
  const GRP_ORDER = ['coconut','palmyrah','aluminium','steel','clay','ceramic','stone','irontools','wood','jewellery',
                     'plants','leaves','grocery','textile','linen','stationery','garden','pooja','agri','other'];
  const GRP_RULES = [
    ['irontools',  /\b(cast\s*iron|aari\s*work|cobbler|sewing\s*awl|stitching\s*tool|sack\s*needle|dog\s*chain|seed\s*remover|cultivator|trowel)\b/],
    ['wood',       /(rat\s*trap[\s\-|,]*wooden|wooden[\s\-|,]*rat\s*trap|wooden\s+(half\s+)?stool|wood\s+stool)/],
    ['coconut',    /\b(coir|coconut|copra|thengai)\b/],
    ['palmyrah',   /\b(palmyrah|palmyra|palm\s*leaf|palm\s*jaggery|panai\s*ola|koram\s*pai)\b/],
    ['aluminium',  /\b(alumini?um)\b/],
    ['steel',      /\bstainless\b/],
    ['ceramic',    /\bceramic\b/],
    ['clay',       /\b(clay|terracotta|terra\s*cotta|earthen)\b/],
    ['stone',      /\b(stone|granite|mortar\s*and\s*pestle|ammikkal)\b/],
    ['jewellery',  /\b(jewellery|jewelry|invisible\s*chain|beads\s*chain|bangle|anklet|necklace|earring)\b/],
    ['plants',     /\b(live\s*plant|stem\s*cuttings|sapling|seedling)\b/],
    ['grocery',    /\b(spices|chilli\s*powder|coriander\s*powder|turmeric\s*powder|pepper\s*powder|masala)\b/],
    ['agri',       /\b(cow\s*dung|manure|vermicompost|fertiliz|fertilis)\b/],
    ['garden',     /\b(grow\s*bag)\b/],
    ['stationery', /\b(note\s*book|notebook|ruled\s*book|stationery)\b/],
    ['pooja',      /\b(kolam\s*powder|conch|sambrani\s*powder|thoranam|om\s*vel|vel\s*idol|maalai)\b/],
    ['irontools',  /\b(rat\s*trap|iron)\b/],
    ['linen',      /\b(towels?|pillows?|floor\s+(oval\s+)?mat)\b/],
    ['textile',    /\b(pavadai|paavadai|frock|lehenga|cotton|t-?shirt|tshirt|scrunchie|apparel|shirt|saree|dhoti|lungi|lunch\s*bag)\b/],
    ['leaves',     /\b(leaves|leaf)\b/],
    ['grocery',    /\b(jaggery|tamarind|honey|snack|pickle|edible)\b/]
  ];
  const CAT_GRP = { plants: 'plants', jewellery: 'jewellery', clothing: 'textile', grocery: 'grocery', spices: 'grocery' };
  const grpIdx = p => {
    const lt = String(p.title || '');
    if (/\bleaves\b/i.test(lt) && !/powder|masala|podi|seeds?|thoranam|plates?/i.test(lt)) return GRP_ORDER.indexOf('leaves');
    const c = CAT_GRP[String(p.category || '').toLowerCase().split('-')[0].trim()];
    if (c) return GRP_ORDER.indexOf(c);
    const t = ' ' + String(p.title || '').toLowerCase() + ' ';
    for (const [g, re] of GRP_RULES) if (re.test(t)) return GRP_ORDER.indexOf(g);
    return GRP_ORDER.indexOf('other');
  };
  // Sort a COPY — `list` keeps feed/arrangement order so slug assignment above
  // and products.json stay byte-stable run to run.
  // Same order inside Fashion Jewellery as _grpSub in index.html.
  const grpSub = p => {
    if (grpIdx(p) !== GRP_ORDER.indexOf('jewellery')) return 0;
    const t = String(p.title || '').toLowerCase();
    if (/hydro/.test(t)) return /beads?\s*chain/.test(t) ? 0 : 1;
    return /invisible\s*chain/.test(t) ? 2 : 3;
  };
  const ssrList = list.slice().sort((a, b) => (grpIdx(a) - grpIdx(b)) || (grpSub(a) - grpSub(b)));

  const itemList = {
    '@context': 'https://schema.org', '@type': 'ItemList',
    itemListElement: ssrList.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: ORIGIN + '/p/' + slugs[String(p.productId)] + '/' })),
  };
  const block = S + '\n' + ssrList.map(p => ssrCard(p, slugs[String(p.productId)])).join('\n') +
    '\n<script type="application/ld+json">' + JSON.stringify(itemList) + '</script>\n';
  const eol = src.includes('\r\n') ? '\r\n' : '\n';
  const out = src.slice(0, si) + block.replace(/\n/g, eol) + src.slice(ei);
  if (out.length < src.length * 0.9) { console.error('suspicious shrink — aborting'); process.exit(1); }
  fs.writeFileSync(idx + '.tmp', out, 'utf8');
  if (!/<\/html>\s*$/.test(fs.readFileSync(idx + '.tmp', 'utf8'))) { console.error('lost the tail — aborting'); process.exit(1); }
  fs.renameSync(idx + '.tmp', idx);
  console.log('  index.html grid pre-rendered (' + ssrList.length + ' cards, grouped) · sitemap ' + urls.length + ' urls');
  console.log('done.');
})();
