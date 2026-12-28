# d0rz

My personal site, live at [d0raka.cc](https://d0raka.cc).

## What's on it

- Selected projects, a short introduction, CV and contact links.
- A responsive layout with locally hosted artwork.

## Tech stack

- TypeScript
- Vite
- Vitest
- GitHub Actions and GitHub Pages

## Local development

```bash
npm install
npm run dev       # dev server
npm test
npm run build     # typecheck and build to dist/
```


## Deployment

Every push to `main` runs `.github/workflows/pages.yml`. The workflow runs the tests, builds the site and publishes `dist/` to the `gh-pages` branch, which GitHub Pages serves.

The custom domain is set in `public/CNAME`. The DNS for `d0raka.cc` points to GitHub Pages: apex A records `185.199.108.153` to `185.199.111.153`, plus a `www` CNAME to `d0raka.github.io`.

## Project structure

```
index.html          page markup and project content
src/
  styles.css
public/             favicons, og image, CV PDF, CNAME
assets/             portfolio artwork and icons
```

## Contact

- [LinkedIn](https://www.linkedin.com/in/d0raka/)
- [GitHub](https://github.com/d0raka)

## License

MIT, see [LICENSE](LICENSE).
