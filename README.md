

# 🧠 MindMap MVP

A **fast, minimal, node-based mind-mapping web app** built with **React + Vite**.
Everything runs **locally in the browser** using `localStorage` — no backend, no sync, no bloat.

This project is intentionally scoped as a **production-ready MVP**, not a feature-heavy tool.

---

## ✨ Core Concept

* Everything is a **node**
* Nodes form a **parent → child graph**
* Connections are rendered as **thin curved SVG lines**
* Nodes can be **expanded / collapsed**
* Changes are **auto-saved instantly**

---

## 🚀 Goals

* ⚡ Obnoxiously fast UI
* 🧘 Minimal, distraction-free interface
* 🧠 Simple mental model
* 💾 Zero backend / zero latency
* 🧪 Clean base for future expansion

---

## 🛠 Tech Stack

* **Frontend**: React 18 + Vite
* **Styling**: Plain CSS (dark theme)
* **Rendering**:

  * Absolutely positioned nodes
  * SVG Bezier connectors
* **Persistence**: `localStorage`
* **Auth**: Local (email + password, MVP-only)

---

## 📁 Project Structure (Simplified)

```
src/
├── auth/           # Local auth context
├── components/     # Canvas, Node, Toolbar
├── hooks/          # useNodes, useAuth, debounce
├── pages/          # Dashboard, MapView
├── services/       # localStorage persistence
├── styles/         # canvas + node CSS
├── utils/          # layout + edge derivation
└── main.jsx
```

---

## 🔐 Authentication (MVP)

* Email + password
* Stored **locally**
* No hashing (intentional MVP trade-off)
* No multi-device sync

> ⚠️ **Not secure for production use**
> This is explicitly a local MVP.

---

## 💾 Persistence Model

* All data stored in `localStorage`
* Flat, readable structures:

  * maps
  * nodes
  * auth state
* Auto-save on every change
* No background sync
* No real-time collaboration

---

## ❌ Explicitly NOT Included

* No AI
* No collaboration
* No sharing
* No export
* No cloud sync
* No theming
* No physics engine

This is **intentional**.

---

## 🧪 Development

### Install dependencies

```bash
npm install
```

### Start dev server

```bash
npm run dev
```


## 🧠 Design Philosophy

* Prefer **clarity over cleverness**
* Prefer **deterministic logic**
* Avoid abstractions until pain exists
* Every file should be readable in isolation



## 🛣 Future (Optional)

These are **possible extensions**, not promises:

* Cloud sync
* Export / image rendering
* Keyboard-first editing
* Templates
* Collaborative editing



## 📜 License

MIT — use it, fork it, break it, improve it.

[*original project was published on 1 Jan 2026*]
