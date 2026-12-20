# Book Explorer

A responsive book discovery application built with React, Vite, Tailwind CSS and Axios. It fetches subject-based book results from the public Open Library API.

## Features

- Search by book subject/category (Science, Technology, Fiction, History, Art, etc.)
- Axios API requests to Open Library
- Separate `SearchForm`, `BookList`, and `BookCard` components
- React `useState` and `useEffect` for state and data fetching
- Loading skeletons, empty states, and network/API error handling
- Sort by most editions, newest, or title A–Z
- Responsive, accessible layout and external book detail links

## Requirements

- Node.js 18 or later
- npm
- Internet connection (the Open Library API and Google Fonts are online services)

## Run locally

1. Download and extract this project.
2. Open the extracted `book-explorer-pro` folder in VS Code.
3. Open the VS Code terminal (**Terminal → New Terminal**).
4. Install dependencies:

   ```bash
   npm install
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open the local URL printed in the terminal (usually `http://localhost:5173`).

## Build and test

Run a production build:

```bash
npm run build
```

If the build succeeds, Vite creates the `dist/` folder. Preview the production build:

```bash
npm run preview
```

### Manual test checklist

- [ ] The app initially loads the Science subject.
- [ ] Search `fiction` and confirm the heading/results update.
- [ ] Select Technology, History, and Art from the category chips.
- [ ] Sort by Title A–Z and confirm titles are alphabetical.
- [ ] Sort by Newest first and confirm years are descending where available.
- [ ] Sort by Most editions.
- [ ] Open a book's Details link in a new tab.
- [ ] Search an unusual subject and verify the empty/error message is readable.
- [ ] Disconnect the internet and search again to verify the connection error.
- [ ] Check the layout at mobile and desktop widths.

## API

Example endpoint:

```text
https://openlibrary.org/subjects/science.json?limit=24
```

The app reads the `works` array from the response. Book cover images use:

```text
https://covers.openlibrary.org/b/id/{cover_id}-M.jpg
```

No API key, account, or login is required.

## Deploy with Vercel

1. Create a GitHub repository named `book-explorer-pro`.
2. In the project terminal, run:

   ```bash
   git init
   git add .
   git commit -m "Build Book Explorer application"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/book-explorer-pro.git
   git push -u origin main
   ```

   Replace `YOUR-USERNAME` with your GitHub username.

3. Sign in to [Vercel](https://vercel.com/) and choose **Add New → Project**.
4. Import the `book-explorer-pro` GitHub repository.
5. Keep the detected settings:
   - Framework preset: Vite
   - Build command: `npm run build`
   - Output directory: `dist`
6. Select **Deploy**. Vercel provides a public URL when deployment finishes.

## Project structure

```text
book-explorer-pro/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── README.md
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    └── components/
        ├── SearchForm.jsx
        ├── BookList.jsx
        └── BookCard.jsx
```

## Component responsibilities

- `App.jsx`: owns the selected category, API request, loading/error states and sorting.
- `SearchForm.jsx`: captures a subject and sends it to the parent through `onSearch`.
- `BookList.jsx`: receives the book array through props and renders loading, empty, or result states.
- `BookCard.jsx`: displays an individual book's cover, title, author, year and Open Library link.
