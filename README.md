# Digital Vault Sample Storefront

A zero-dependency, static single-page sample vault designed for pitching YouTube creators. No backend, no real payments, and mobile-first dark UI.

## Files

- `index.html` — Semantic page structure and checkout modal markup
- `style.css` — Responsive dark-theme styling (`360px` to desktop) with dynamic accent variables
- `script.js` — Single `CONFIG` object at the top plus DOM rendering, keyboard-accessible FAQ accordion, and modal focus trap

---

## How to Swap `CONFIG` for a New Creator (5 Minutes)

Open `script.js` and edit only the `CONFIG` object at the top of the file:

1. **Brand & Visuals**
   - `creatorName`: Creator or channel name
   - `niche`: Short craft label (e.g., `"DaVinci Resolve PowerGrades"` or `"After Effects Presets"`)
   - `tagline` / `heroSubhead`: Outcome-focused headline and one-line subhead
   - `accentColor`: Any hex code (e.g. `"#F59E0B"`, `"#38BDF8"`, `"#10B981"`). Button contrast (`#0B0D12` vs `#FFFFFF`), icon tints, and borders adjust automatically.
2. **File Grid (`files`)**
   - Replace the placeholder objects (`name`, `description`, `icon`).
   - Built-in SVG icon keys: `"bus"`, `"eq"`, `"mic"`, `"sliders"`, `"wave"`, `"doc"`.
   - Keep the shared sample **generic** and use **placeholder names only** unless the creator has given permission to use their real name, logo, or file names.
3. **Pricing Tiers (`bundles`)**
   - Defaults to 2 one-time tiers (`Starter Pack` and `Full Vault`) so there are zero recurring update obligations, and automatically centers 2 tiers cleanly (or displays a 3-column grid if you add a 3rd non-recurring bundle).
   - Set `highlighted: true` (and optional `badge`) on the featured tier.
4. **Delivery (`howItWorks`) & `faq`**
   - Update wording for the creator's software (e.g., DaVinci Resolve / Premiere / Ableton) if needed.
   - Keep `trustPoints`, refund policy, and license answers generic/placeholder unless the creator has agreed to specific terms.

Refresh `index.html` locally to verify before deploying.

---

## How to Deploy for a Shareable Link

### Option A: Netlify Drop (Fastest — ~30 seconds, no Git required)

1. Go to [app.netlify.com/drop](https://app.netlify.com/drop).
2. Drag and drop the `sample_vault` folder onto the upload zone.
3. Netlify immediately generates a live HTTPS URL (e.g. `https://random-name.netlify.app`).
4. Optional: Click **Site configuration → Change site name** to give it a clean URL like `https://sessionlab-sample.netlify.app`.

*(To share multiple creator previews later, deploy separate folders or duplicate the project on Netlify with custom subdomains.)*

### Option B: GitHub Pages (Free custom repo URL)

1. Create a new public GitHub repository (e.g. `vault-sample-demo`).
2. Push the contents of `sample_vault/` (`index.html`, `style.css`, `script.js`) to the root of `main`:
   ```bash
   git init
   git add index.html style.css script.js README.md
   git commit -m "Add sample digital vault page"
   git branch -M main
   git remote add origin https://github.com/<your-username>/vault-sample-demo.git
   git push -u origin main
   ```
3. In the repository on GitHub, open **Settings → Pages**.
4. Under **Build and deployment**, set **Source** to `Deploy from a branch`, select `main` and `/ (root)`, then click **Save**.
5. Wait ~1–2 minutes and copy the live URL (`https://<your-username>.github.io/vault-sample-demo/`).
