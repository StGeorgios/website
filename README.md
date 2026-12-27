# Georgios Stefanidis, personal website (static version)

A multilingual personal portfolio, blog and business card built with plain **HTML, CSS and JavaScript**. There is no server code and no build step, so the folder can be published as is on GitHub Pages.

The site belongs to Georgios Stefanidis. Contact details, texts and images are placeholders for now.

## Features

* Four languages: English (default), Français, Русский, Deutsch. The choice is set with `?lang=xx` and remembered in `localStorage`.
* Light and dark themes: dark by default, and the visitor's own choice is remembered in `localStorage`.
* Shared header, navigation and footer rendered from one configuration file.
* Responsive layout with a slide in menu on small screens, scroll reveal animations, gallery lightbox and a back to top button.
* Contact form that validates in the browser and opens the visitor's email app with the message filled in.

## Structure

```
index.html  about.html  projects.html  engineering.html  programming.html
passions.html  drawings.html  medieval.html  sport.html  contact.html  404.html

assets/
  css/style.css        all styling (themes, layout, components)
  js/boot.js           sets theme and language before the page paints
  js/site.js           name, contact details, social links, navigation, icons
  js/i18n.js           translations (same keys in every language)
  js/main.js           header and footer rendering, translations, interactions
  fonts/Florence.ttf   display font
  img/                 favicon, theme art and the placeholder image
  img/art/             own drawings and photos: watermarked, web sized, shuffled
```

## Editing

* **Name, email, phone, social links, menu:** `assets/js/site.js`.
* **Texts:** `assets/js/i18n.js`. Any element with `data-i18n="key"` shows the translation for that key; the English text written in the HTML is only a fallback.
* **Images:** replace `assets/img/placeholder.svg` references in the HTML with your own files in `assets/img/`. Gallery items open in the lightbox automatically.
* **Own drawings and photos:** never add an original here. A script kept outside this repository shrinks a copy, drops its metadata, burns in the watermark and shuffles it into tiles; only that result goes in `assets/img/art/`, as a big and a `-small` file. `initArt` in `main.js` puts the tiles back in order on a `<canvas class="art">`: the small ones first, then the big ones in the background for the lightbox.
* **New page:** copy an existing `.html` file, change `data-page` and `data-title` on `<body>`, then add it to `nav` in `site.js` if it should appear in the menu.
* **CV download:** put the PDF in `assets/docs/` and replace the disabled button on `about.html` with `<a class="btn" href="assets/docs/CV.pdf" download>`.

## Preview locally

Opening `index.html` directly in a browser works. For behaviour identical to GitHub Pages, serve the folder over HTTP, for example:

```
python -m http.server 8000
```

then open http://localhost:8000/.

## Publishing on GitHub Pages

Push the contents of this folder to a repository and enable Pages for the branch. All links are relative, so the site works both at `username.github.io` and at `username.github.io/repository/`.

`404.html` guesses the site root so that its styles load on deep missing URLs. For a project site (`username.github.io/repository/`) this is automatic; for a user site (`username.github.io`) set `SITE_ROOT = "/"` at the top of `404.html`.

## Static limitations

* The contact form cannot send email by itself, because GitHub Pages has no server. It opens the visitor's own email client instead. A third party form service could be added later if a direct send is required.
* Header, footer and translations are rendered by JavaScript. With JavaScript disabled, page content still shows in English but without the menu.
