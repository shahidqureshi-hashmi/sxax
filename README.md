# Sher Watches — Online Store

Ek complete, static (no-backend) watch store:

- **`index.html`** — homepage, product catalogue, cart drawer
- **`checkout.html`** — delivery address form, order placement, email trigger
- **`admin.html`** — password-protected admin panel jahan saare orders dikhte hain
- **`css/style.css`** — poori styling (dark/gold "Sher" theme)
- **`js/products.js`** — watches ki list (yahin se naye watches add karein)
- **`js/cart.js`** — cart logic
- **`js/orders.js`** — order save karna + email bhejna

Koi build step nahi chahiye — sirf `index.html` ko browser mein khol kar dekh sakte hain,
ya neeche diye steps se GitHub Pages par publish kar sakte hain.

---

## 1. Naye watches add karna

`js/products.js` file kholein aur `PRODUCTS` array mein naya object add karein:

```js
{ id:"sh-09", name:"Sher Naya", tag:"Sport", price:19999, gold:"#c6952c", desc:"Short description." }
```

`id` hamesha unique hona chahiye.

---

## 2. Email notification setup (zaroori — is ke baghair email nahi jayegi)

Yeh site static hai (koi server nahi), is liye order-placed email bhejne ke liye
**EmailJS** (free tier) use hota hai. Setup sirf 5 minute ka hai:

1. **https://www.emailjs.com** par free account banayein.
2. **Email Services** → apna Gmail/Outlook connect karein → aapko ek **Service ID** milegi.
3. **Email Templates** → naya template banayein. Template body mein yeh variables use karein:
   ```
   Naya order aaya hai!

   Order ID: {{order_id}}
   Date: {{order_date}}

   Customer: {{customer_name}}
   Phone: {{customer_phone}}
   Email: {{customer_email}}
   Address: {{customer_address}}

   Items:
   {{order_items}}

   Total: {{order_total}}
   ```
   Template save karne ke baad aapko ek **Template ID** milegi.
4. **Account** → **General** mein aapki **Public Key** milegi.
5. Yeh teeno values `js/orders.js` file ke top mein `EMAILJS_CONFIG` object mein daal dein:
   ```js
   const EMAILJS_CONFIG = {
     PUBLIC_KEY:  "abc123...",
     SERVICE_ID:  "service_xxxx",
     TEMPLATE_ID: "template_xxxx",
   };
   ```
6. **Template settings → "To Email"** field mein apni email address daal dein (jahan
   order notifications aani chahiye).

Bas — ab jab bhi koi customer "Place Order" dabayega, aapko email mil jayegi.
Jab tak yeh values fill nahi hoti, site normal kaam karegi (order save hoga, success
page dikhega) lekin email nahi jayegi — browser console mein warning show hogi.

---

## 3. Admin panel

`admin.html` par jaakar orders dekh sakte hain.

- Default password: **`sher123`**
- Password change karne ke liye `admin.html` file mein yeh line dhoondein:
  ```js
  const ADMIN_PASSWORD = "sher123";
  ```
  aur naya password likh dein.

**Important limitation:** yeh site static hai, is liye admin panel orders ko
**browser ki localStorage** se padhta hai — matlab sirf wahi orders dikhenge jo
**usi browser/device** se place hue hon (customer ke phone/laptop se nahi).
Real-world use ke liye email hi asal record hai (upar wala EmailJS setup).

**Agar aap chahte hain ke admin panel mein SAARE customers ke orders (kisi bhi
device se) dikhein**, is ke liye ek chhoti si backend/database chahiye hogi —
maslan free Google Sheets + Apps Script, ya Firebase. Agar chahein to main
yeh upgrade bhi bana sakta hoon.

---

## 4. GitHub par publish karna

```bash
cd sher-watches
git init
git add .
git commit -m "Sher Watches store"
git branch -M main
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main
```

Phir GitHub par:
1. Apni repo kholein → **Settings** → **Pages**
2. **Source**: "Deploy from a branch" → Branch: `main` → folder: `/ (root)`
3. Save karein — kuch minutes mein aapki site
   `https://<your-username>.github.io/<repo-name>/` par live ho jayegi.

---

## 5. Local mein test karna

Koi build step nahi — bas ek local server chala kar dekh sakte hain (double-click
se bhi khulta hai lekin server behtar hai):

```bash
cd sher-watches
python3 -m http.server 8000
```

Phir browser mein `http://localhost:8000` kholein.
