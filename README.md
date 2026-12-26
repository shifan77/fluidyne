# FLUIDYNE website

Static website (HTML, CSS, JavaScript). No framework and no dependencies.

## Structure
```
index.html                      Home, About, Products, Industries, Contact, product detail view
css/styles.css                  All styles
js/app.js                       Navigation, product catalogue, product pages, enquiry form
js/products.js                  Product data (edit this file to change products)
public/assets/images/           Logo and page images
public/assets/products/         45 product photos
public/catalogue/               FLUIDYNE_Company_Profile.pdf (the Download Catalogue file)
scripts/build.mjs               Build script (copies the site into dist/)
vercel.json, package.json       Deployment settings
```

## Run locally
```
npm run build
npm start        # http://localhost:3000
```

## Vercel settings
- Framework Preset: Other
- Build Command: `npm run build`
- Output Directory: `dist`
- Install Command: leave default (there are no dependencies)

## Change the catalogue PDF
Replace `public/catalogue/FLUIDYNE_Company_Profile.pdf` and keep the same file name.

## Add or edit a product
Add the photo to `public/assets/products/`, then add an entry in `js/products.js`.
