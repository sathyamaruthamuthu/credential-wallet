# Credential Wallet (UIDAI Sandbox Frontend Assignment)

A Progressive Web App frontend for a "Digital Wallet" experience. A test user can view simulated identity credentials (mock Aadhaar, Virtual ID and eKYC profile) and securely reveal sensitive numbers. All data is mock data.

**Stack:** React, TypeScript, Vite, Context API, Jest and React Testing Library, vanilla JavaScript service worker.

## Run it

```bash
npm install
npm run dev
```

Open the local URL that Vite prints (usually http://localhost:5173).

## What is built

### Part 1: Dashboard and state management
- A responsive CSS Grid of credential cards.
- State is held in a React Context (`CredentialsContext`) that fetches `GET /api/credentials` once and stores the list, a status (`loading`, `success`, `error`) and an error message.
- Three UI states are handled: **Loading**, **Error** and **Empty** (a successful response with no credentials).
- The mock API is a static file at `public/api/credentials`, served as a real network request so the service worker can intercept it.

To see the other states, add a query parameter to the URL:

| URL | State shown |
| --- | --- |
| `/` | Credentials list |
| `/?state=error` | Error state (simulated API failure) |
| `/?state=empty` | Empty state (user has no credentials) |

### Part 2: `SecureDataMask` component
- Receives a sensitive string and shows it masked, for example `XXXX-XXXX-1234` (digits are masked, separators are kept).
- A "Tap to Reveal" button shows the full value and re-masks it automatically after 10 seconds.
- Only an `isRevealed` boolean is kept in state. The full value is never copied into state, and the timer is cleared on unmount.
- Accessibility: a real `<button>` (keyboard operable), the visual mask is hidden from screen readers and replaced with readable text ("Masked Aadhaar number, ending 1234"), and an `aria-live="polite"` region announces "revealed" and "hidden".

### Part 3: Offline support and tests
- `public/serviceworker.js` intercepts `GET /api/credentials` with a network-first strategy. Successful responses are saved in Cache Storage, and when the network is offline the last known credential list is served from the cache.
- The worker is registered in `src/main.tsx` in production builds only. A web manifest is included.
- Jest and React Testing Library tests for `SecureDataMask` use fake timers to click the button, check the value is unmasked, advance 10 seconds and check it is masked again. They also cover the exact 10 second boundary and timer cleanup on unmount.

## Run the tests

```bash
npm test
```

## Try the offline behaviour

The service worker only runs in a production build:

```bash
npm run build
npm run preview
```

1. Open http://localhost:4173 while online and wait for the credentials to load.
2. Reload once so the page is controlled by the service worker.
3. In DevTools, open **Application > Service Workers** and tick **Offline**, then reload.
4. The credentials list is still shown, served from Cache Storage.

## Notes and limitations
- All data is fake. No real identity data is used anywhere.
- A login screen is not included, since none of the three requested parts requires it.
- Cached credentials are stored in the browser's Cache Storage. In a real deployment only masked data should be cached, and the cache should be cleared on logout.
