# Open Graph (social share) images

One image per page, named after the page's HTML file.

| Page | OG image |
|------|----------|
| `razorpay/product-manager/recon.html` | `assets/og/razorpay-recon.png` |
| `internshala/product-manager/monetisation.html` | `assets/og/internshala-monetisation.png` |

**Convention:** `foo.html` → `assets/og/foo.png`, referenced in that page's
`<head>` as an absolute URL:

```html
<meta property="og:image" content="https://venkateshgupta.in/assets/og/foo.png">
<meta name="twitter:image" content="https://venkateshgupta.in/assets/og/foo.png">
```

**Recommended size:** 1200×630 px (1.91:1) for the cleanest preview across
platforms. Keep files under ~1 MB.
