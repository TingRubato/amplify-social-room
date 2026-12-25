# src/

module: src/
level: L2
parent: /AGENTS.md
members:
  main.tsx: browser entry. It hydrates prerendered HTML when data-route matches the path, and renders from scratch otherwise.
  entry-server.tsx: build-time entry. render(url) returns the full HTML of one route.
  App.tsx: route table and the frame shared by all pages (Nav, Menu, PromoWidget). Only Home loads eagerly.
  index.css: global styles
  App.css: styles from the starter template
  RoomSelector.tsx: Amplify Data room picker. No page imports it.
  utils.ts: Amplify Data helpers for RoomSelector.tsx
  vite-env.d.ts: Vite type declarations
  Components/: page sections, one directory per section
  Pages/: one component per route
  assets/: images and stylesheets
protocol: Update this header on change, then check AGENTS.md
