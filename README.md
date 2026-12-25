# Dukaan Dost

**One form. A complete online presence for a small-town shop.**

Live demo: https://elite-ujju.github.io/dukaan-dost/

Dukaan Dost is a done-for-you online presence system for gyms, salons, cafes, coaching institutes and retail shops. We fill one form with the owner, and the shop gets a website, WhatsApp booking, a Google review poster, offer posters and a weekly report in Hindi.

## The problem

Good shops in towns like Jhunjhunu, Rajasthan are hard to find online.

- Many have no website and very few Google reviews, so enquiries depend on walk-ins.
- During our fieldwork, one gym had about 30 Google reviews while its competitor had more than 230. Its Instagram had been quiet for weeks.
- Owners are busy running the shop. They do not have time to manage a website, posters and reviews.
- Website builders and CRMs cost too much, are mostly in English, and expect technical skill.

The idea came from pitching 12 salons in Jhunjhunu in person and building demo websites for them.

## The solution

1. **Show the gap.** A one-page report compares the shop with a competitor on Google.
2. **Fill one form.** We do this with the owner in about 20 minutes.
3. **Hand over everything.** Website, WhatsApp booking, review QR and posters are ready to use.
4. **Report every week.** The owner gets a short Hindi message on WhatsApp. There is no dashboard to learn.

## What works in this demo

| Part | What it does |
| --- | --- |
| Setup form | Updates every preview live, checks phone and link, saves in the browser |
| Gap report | Reviews, rating, website and Instagram compared, a score with its formula shown, and a catch-up planner |
| Website | Rate list, live open or closed status in India time, WhatsApp booking form, call and directions. Opens from a share link or downloads as one HTML file |
| Review QR | Scannable QR on an A4 poster, ready to download or print |
| Offer poster | Seven occasions and two colours, sized 4:5 for Instagram and WhatsApp status |
| Google profile kit | Description, service list, review reply and a setup checklist |
| Hindi report | WhatsApp-style message that changes with the numbers, with copy, send and listen |
| Demo shops | Gym, salon and cafe samples, plus a clear button |

## What is not built yet

We would rather say this clearly.

- There is no backend or login. Form data stays in the browser, or inside the share link.
- The weekly numbers are typed in by hand. They are not fetched from Google or WhatsApp.
- The weekly WhatsApp message is sent by a person. Automatic sending needs the WhatsApp Business API.
- The dukaandost.in address shown in the preview is a plan, not a live domain.
- Google profile steps are done by hand with the owner.

## Honest by design

- No fake reviews, and no gifts in exchange for reviews. Every customer is asked for an honest one.
- No promised results. The catch-up planner is simple arithmetic and says so.
- Every sample shop is marked Demo. The samples use a dummy phone number, so a demo can never message a stranger.

## Tech stack

- HTML, CSS and plain JavaScript, with no build step and no framework
- [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) from the jsDelivr CDN, pinned with an integrity hash
- Canvas for the posters, so the preview, download and print are the same image
- Baloo 2 and Mukta from Google Fonts, which cover both Latin and Devanagari
- Hosted on GitHub Pages

## Run it

Download or clone the repository and open index.html in a browser. An internet connection is needed for the fonts and the QR library.

    git clone https://github.com/Elite-ujju/dukaan-dost.git
    cd dukaan-dost
    python -m http.server 8000

Then open http://localhost:8000

## Files

    index.html   page structure
    style.css    design and print styles
    script.js    form, previews, website builder, posters, report
    README.md    this file

## Team

**Team Alpha Elite**: Ujjawal Chananiya (solo)
BCA 1st year, Seth Motilal PG College, Jhunjhunu, Rajasthan
GitHub: [Elite-ujju](https://github.com/Elite-ujju)
