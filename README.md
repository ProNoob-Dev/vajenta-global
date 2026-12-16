# Vajenta Global

Website for **Vajenta Global**, a founder-led Indian export house (spices, basmati rice, textiles, handicrafts) that also provides technology services (AI agents & automation, LLM/RAG chatbots, web applications, APIs & integrations).

Live site: https://vajenta-global.pages.dev/

## Features

- Interactive 3D globe (Three.js) centred on India with animated trade routes and a container ship sailing Nhava Sheva → Jebel Ali → Rotterdam
- Globe lighting follows real India time (IST): golden morning, bright day, sunset evening, deep-blue night with city lights — never a black ball
- Live India clock chip, seasonal colour grading (winter/summer/monsoon), gentle winter snowfall
- Automatic festival themes by date: Christmas, New Year, Diwali, Holi, Eid, Independence Day, Republic Day, Makar Sankranti/Pongal, Ganesh Chaturthi, Navratri/Dussehra, Onam, Raksha Bandhan
  - Preview any theme with `?festival=christmas` (diwali, holi, eid, newyear, independence, republic, sankranti, ganesh, navratri, onam, rakhi)
  - Preview time-of-day lighting with `?time=morning|day|evening|night`
- Product category cards that expand in place with specs, packing and MOQ; spec numbers count up on scroll; floating spec tags on photos
- Technology Services section in the same deep-green/gold theme: AI agent network (glowing 3D node graph), hologram dashboard (animated charts, chat and code), and a scroll-story device that rotates through service screens; tech enquiries go through the same Web3Forms form
- Enquiry form emails submissions to vejantaglobal@gmail.com via Web3Forms (the access key in the page is public by design — it can only deliver mail to that inbox), with a WhatsApp enquiry fallback
- Honest positioning: registrations shown by real status (IEC/GST in progress, APEDA/FSSAI/MSME planned), no inflated claims
- Zero emoji, responsive on mobile/tablet/desktop, fast load (index.html ~148 KB, assets split under `/assets/`)

## Structure

- `index.html` — the whole page (markup, styles, scripts)
- `assets/` — product photos, earth textures and the Three.js bundle, split out of the original single-file build
- `wrangler.toml` — Cloudflare Pages configuration

## Deploy (Cloudflare Pages)

### One-click / auto-deploy from GitHub (recommended)

1. Cloudflare dashboard → Workers & Pages → `vajenta-global` → Settings → Build & deployments → Connect to Git
2. Authorize the Cloudflare GitHub App and select this repository
3. Settings: production branch `main`, build command *(empty — no build step)*, build output directory `/`
4. Every push to `main` now deploys automatically

### Manual deploy with Wrangler

```bash
npx wrangler pages deploy . --project-name vajenta-global
```

## Notes

- No secrets in this repo. The Web3Forms access key is a public client key.
- WhatsApp number on the site is still a placeholder — replace it when the business number is final.
- Product categories are samples until the final product line is locked.
