# Movie Hub

Movie Hub is a React web app for discovering movies, searching and filtering the catalog, viewing movie details, and saving favorites to a signed-in account. Movie listings and movie information come from The Movie Database (TMDB). Firebase provides authentication and per-user favorite storage.

- Production: [movie-hub-lime.vercel.app](https://movie-hub-lime.vercel.app/)
- Source: [Daniel-mwangangi148/Movie-Hub](https://github.com/Daniel-mwangangi148/Movie-Hub)
- Full project guide: [Movie Hub Project Documentation](./Movie_Hub_Project_Documentation.docx)

The app is a movie discovery interface. It does not implement a custom machine-learning recommendation engine; the similar-movie section uses TMDB's similar-movie endpoint.

## Features

- Browse Trending, Popular, Top Rated, and Upcoming movies.
- Search titles and filter by genre, with paginated results.
- Open movie details with cast, reviews, trailers when available, and similar titles.
- Register and sign in using email/password or Google.
- Verify an email, resend the verification email, and request a password reset.
- Save and remove favorite movies when signed in.
- Switch between dark and light themes. Dark is the default; the selected theme is saved in browser local storage.
- Responsive movie cards, loading placeholders, and inline SVG interface icons.

## Technology

React 19, Vite 8, React Router 7, Tailwind CSS 4, Axios, Firebase 12, TMDB API, and Vercel hosting.

## Run locally

Requirements: Node.js and npm.

```bash
npm ci
```

Create a `.env` file in the project root and add the variables listed below. Then start the development server:

```bash
npm run dev
```

Vite prints the local preview URL, usually `http://localhost:5173/`.

## Environment variables

The browser app reads these values from Vite environment variables. Do not commit `.env` files or put private server credentials in variables prefixed with `VITE_`; Vite bundles these values into client code.

```dotenv
VITE_TMDB_API_KEY=your_tmdb_api_key
VITE_FIREBASE_API_KEY=your_firebase_web_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_firebase_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_firebase_app_id
VITE_FIREBASE_MEASUREMENT_ID=your_measurement_id
```

Use values from the intended TMDB and Firebase projects. Restrict provider keys and configure Firebase Authentication domains and Firestore rules in their respective consoles. This repository does not contain a Firestore rules file, so the production rules must be checked in Firebase directly.

## Project structure

```text
src/
  components/       Shared UI, routing guards, icons, and loading states
  components/layout Navigation and account menu
  components/movies Movie cards, filters, skeletons, and trending hero
  context/          Authentication, favorites, and theme state
  firebase/         Firebase app, Auth, and Firestore initialization
  pages/            Home, details, favorites, and account screens
  services/         TMDB, Firebase Auth, and favorite data operations
  utils/            Favorite-related utilities
public/             Favicon, icons, and static images
```

## Routes

| Path | Purpose | Access |
| --- | --- | --- |
| `/` | Browse, search, filter, and paginate movies | Public |
| `/movie/:id` | Movie details and related content | Public |
| `/favorites` | View saved movies | Signed in |
| `/login` | Email/password or Google sign-in | Guests |
| `/register` | Create an account | Guests |
| `/verify-email` | Verification instructions and resend action | Public route; message state is passed during registration/login |
| `/forgot-password` | Request a password reset email | Public |
| Other paths | Not-found screen | Public |

## Useful commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Create the production build in `dist/` |
| `npm run preview` | Preview the built app locally |
| `npm run lint` | Run ESLint across the project |

There is no automated test script in `package.json` yet.

## Data and account notes

TMDB supplies movie lists, search, genres, movie details, credits, videos, reviews, and similar movies. Firebase Authentication handles accounts. Favorite records are stored in Firestore below `users/{uid}/favorites/{movieId}`. The login flow redirects unverified email/password users to email verification, while `/favorites` currently checks for an authenticated user.

The selected movie category is held in page state; only search and page are reflected in the URL query string. Returning from a movie opened from Trending can therefore land on the Popular category even when the return URL contains `category=trending`.

## Build and deployment

The production site is hosted on Vercel. In this repository, pushing commits to `master` has triggered the connected production deployment. After a push, check the Vercel deployment status and open the production site to verify the change.

Before a release, run `npm run build`, review `npm run lint`, and smoke-test the affected pages. The current source audit confirmed the Vercel site and theme toggle; it did not verify Firebase production rules, OAuth settings, or all account flows.

## Current verification and known follow-up

- `npm run build` succeeds. Vite reports a JavaScript bundle above its 500 kB warning threshold; consider code splitting if it improves real loading performance.
- `npm run lint` currently reports Fast Refresh export errors in `src/context/AuthContext.jsx` and `src/context/FavoritesContext.jsx`.
- `MovieDetails` logs detailed API response data during development and does not show a dedicated error screen if movie loading fails.
- After an unverified email/password login, the app signs the user out before navigating to the verification page. The resend action then has no current Firebase user, but the page may still display a success message.
- Firestore rules are managed outside this repository; verify the deployed rules and cross-user access in Firebase.
- The app does not currently expose Privacy Policy or Terms pages.

## Attribution

Movie data and images are provided through TMDB. Review TMDB's current attribution and API requirements for the intended public use of the application.
