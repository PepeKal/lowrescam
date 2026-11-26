# LowRes Cam – website

Static website for **LowRes Cam**, a simple camera app for iPhone and Android that saves compact 4:3 JPG photos straight into a folder you choose, with quick naming and automatic numbering.

This repository hosts the public pages required by the app stores:

| Page | File | Purpose |
|------|------|---------|
| Home | `index.html` | App introduction and features |
| Privacy policy | `privacy.html` | Privacy policy (English and Finnish) |
| Support | `support.html` | Contact: support@rock-la.app |

The pages are plain HTML and CSS with a tiny script for the FI/EN language switch. There is no build step, framework or external dependency.

## Files

```
index.html     Home page
privacy.html   Privacy policy
support.html   Support / contact
style.css      Shared styles
lang.js        Language switcher (FI / EN)
icon.png       App icon (512 px)
favicon.png    Favicon (64 px)
```

## Publishing with GitHub Pages

1. Put all files in the **root** of the repository (not inside a folder).
2. Go to **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **Deploy from a branch**.
4. Select branch **main** and folder **/ (root)**, then click **Save**.
5. After a minute or two the site is live at `https://<username>.github.io/<repository>/`.

### Custom domain

1. In **Settings → Pages → Custom domain**, enter your domain (for example `lowrescam.example.com`) and click **Save**.
2. In your domain's DNS settings, add the records:
   - **Subdomain:** a `CNAME` record with the name of the subdomain (for example `lowrescam`) pointing to `<username>.github.io`.
   - **Apex domain:** four `A` records for `@` pointing to `185.199.108.153`, `185.199.109.153`, `185.199.110.153` and `185.199.111.153`.
3. Wait for DNS to update (10–60 minutes, sometimes longer), then tick **Enforce HTTPS** in the Pages settings.

GitHub adds a `CNAME` file to the repository when a custom domain is set. Keep it, or the domain setting is lost.

## Using the URLs in the app stores

- **Google Play Console:** *App content → Privacy policy* – `https://<your-domain>/privacy.html`
- **App Store Connect:** *App Privacy → Privacy Policy URL* – `https://<your-domain>/privacy.html`
- **App Store Connect:** *Support URL* – `https://<your-domain>/support.html`

## Editing

- Edit the HTML files directly. Each text block exists in both languages: look for `data-l="en"` and `data-l="fi"`.
- Update the "Last updated" date in `privacy.html` whenever the policy changes.
- Colours and layout are controlled by the variables at the top of `style.css`.
- To preview locally, open `index.html` in a browser.

## Contact

Rock-la applications – support@rock-la.app

---

# LowRes Cam – verkkosivusto (suomeksi)

Staattinen verkkosivusto **LowRes Cam** -sovellukselle. LowRes Cam on yksinkertainen kamerasovellus iPhonelle ja Androidille, joka tallentaa pienikokoiset 4:3-JPG-kuvat suoraan valitsemaasi kansioon nopealla nimeämisellä ja automaattisella numeroinnilla.

Tämä repositorio sisältää kauppojen vaatimat julkiset sivut: etusivun (`index.html`), tietosuojakäytännön (`privacy.html`) ja tukisivun (`support.html`, sähköposti support@rock-la.app). Sivut ovat pelkkää HTML:ää ja CSS:ää, eikä niiden julkaisu vaadi rakennusvaihetta.

**Julkaisu GitHub Pagesillä:** laita kaikki tiedostot repositorion juureen → **Settings → Pages** → Source: *Deploy from a branch* → Branch: `main`, kansio `/ (root)` → Save. Oman domainin voi liittää samalla sivulla kohdassa *Custom domain* ja DNS-tietueet lisätään domainin palveluntarjoajalla (aliverkkotunnus: `CNAME` → `<käyttäjänimi>.github.io`).

**Kauppalinkit:** tietosuojakäytännön osoite on `https://<oma-domain>/privacy.html` ja tuen osoite `https://<oma-domain>/support.html`.
