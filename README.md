# Vue 3 + Vite

This template should help get you started developing with Vue 3 in Vite. The template uses Vue 3 `<script setup>` SFCs, check out the [script setup docs](https://v3.vuejs.org/api/sfc-script-setup.html#sfc-script-setup) to learn more.

Learn more about IDE Support for Vue in the [Vue Docs Scaling up Guide](https://vuejs.org/guide/scaling-up/tooling.html#ide-support).

# TV Shows Dashboard

## Overview

This is a simple TV shows dashboard built using Vue 3. It allows users to browse shows by genre, search for shows, and view detailed information including cast.

The application uses the TVMaze public API.

---

## Architectural Decisions

### Why Vue 3

Vue 3 was chosen because:

* It provides a simple and clean syntax for building UI
* Composition API makes it easy to organize logic into reusable units
* Lightweight compared to larger frameworks
* Good balance between structure and flexibility for a small project

---

### Why Composables (instead of a global store)

Instead of using a state management library like Vuex or Pinia, composables were used because:

* The application does not require complex global state
* Logic can be grouped by feature (shows, search, details)
* Keeps the code modular and easy to maintain
* Reduces unnecessary complexity

---

### Component Structure

The app is divided into:

* **Components** → reusable UI (cards, rows, header, search)
* **Views** → page-level components (Home, Search, Details)
* **Composables** → data and business logic
* **Services** → API calls

This separation helps keep UI and logic independent.

---

### Data Handling

* API calls are handled in a separate service layer
* Composables manage:

  * loading state
  * error state
  * data transformation
* UI components only focus on rendering

---

### Infinite Scroll

* Data is fetched page by page
* When user scrolls near the bottom, next page is loaded
* A small banner notifies the user that new data has been added

---

### Error Handling

* Errors are caught in composables
* Each composable exposes an `error` state
* UI displays a simple message when something fails

---

### Image Handling

* Some API responses do not include images
* Fallback UI is used to avoid broken images
* Ensures consistent layout

---

## Tech Stack

* Vue 3 (Composition API)
* Vue Router
* Fetch API
* Plain CSS

---

## Node and NPM Versions

Recommended versions:

* Node.js: 18.x or higher
* npm: 9.x or higher

(Any recent LTS version should work)

---

## How to Run the Project

1. Install dependencies

```bash
npm install
```

2. Start development server

```bash
npm run dev
```

3. Open in browser

```
http://localhost:5173
```

---

## Notes

* The project is intentionally kept simple without external UI libraries
* Focus was on clean structure, usability, and handling edge cases
* No over-engineering was introduced given the time constraint

---

## Future Improvements

* Improve landing experience by introducing clear sections like Trending, Top Rated, and Airing Today to make the first screen more useful and engaging
* Enhance show cards by displaying only essential information such as poster, title, rating, year, and status to improve scannability
* Add basic filtering and sorting capabilities (genre, rating, status, popularity) to make the dashboard more interactive and user-driven
* Improve the show details page by adding structured information such as seasons, runtime, status, and a clearer overview section, along with a more mobile-friendly cast layout
* Introduce proper UI states including skeleton loaders, empty states, retry mechanisms, and fallback images to improve perceived completeness