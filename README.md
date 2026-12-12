# Vitral Institute

Client-side React application built with Vite, React Router, and Tailwind CSS.

## Development

```sh
npm install
npm run dev
```

## Production

```sh
npm run build
npm run preview
```

The production build is written to `dist/`. For Hostinger, upload the contents
of `dist/` to `public_html`; the included `public/.htaccess` is copied into the
build and rewrites unknown paths to `index.html` for client-side routing.
