# amplify-social-room

project: amplify-social-room - the public website www.evonneweinhaus.com
stack: React 18.3 + React Router 7.5 + Vite 5.2 + TypeScript 5 + GSAP 3 + AWS Amplify Hosting

directory:
  src/: browser app and build-time renderer (3 subdirectories: Components/, Pages/, assets/)
  scripts/: build steps that run after Vite. prerender.mjs writes the final HTML files and sitemap.xml. seo.mjs holds each route's title, description, canonical and structured data.
  amplify/: Amplify Gen 2 backend (2 subdirectories: auth/, data/)
  public/: files copied to the site root, including robots.txt
  docs/: performance notes

config:
  package.json: `npm run build` runs tsc, the browser build, the server build and prerender.mjs in that order
  vite.config.ts: React plugin and image compression
  index.html: the shell that both builds share

rendering:
  `/` and `/speakings` ship as complete HTML, and the browser hydrates them.
  `/book` and `/upsell` render in the browser only.
  dist/404.html is the empty app shell.

[PROTOCOL]: Update this header on change, then check AGENTS.md
