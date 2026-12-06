# Gallery App

A responsive image gallery built with **React** and **Tailwind CSS**. It fetches photos from a public REST API and lets you move between pages using **Prev** and **Next** buttons.

**Live Demo:** [add your Vercel/Netlify link here]

![Gallery App Screenshot](<img width="1812" height="891" alt="Screenshot 2026-12-06 120518" src="https://github.com/user-attachments/assets/59f6537d-2fac-4385-96fc-90794c0d6e95" />
)

## Features

- Fetches images and photographer names from a public API
- Pagination with Previous and Next buttons
- Shows the current page number
- Responsive grid layout styled with Tailwind CSS
- Each image card shows the photographer's name

## Tech Stack

- React.js
- Vite
- Tailwind CSS
- JavaScript (ES6+)
- REST API (Picsum Photos)

## What I Learned

- Using `useState` to store the images and the current page number
- Using `useEffect` to fetch new data whenever the page changes
- Fetching data from an API with `fetch` and `async/await`
- Rendering lists with `.map()`
- Building responsive layouts with Tailwind CSS utility classes

## Getting Started

Make sure Node.js is installed, then run:

```bash
# Clone the repository
git clone https://github.com/zayedshaikh7/GalleryApp.git

# Go to the project folder
cd GalleryApp

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open `http://localhost:5173` in your browser.

## Project Structure

```
GalleryApp/
├── src/
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
└── vite.config.js
```

## Future Improvements

- Disable the Prev button on the first page
- Add a loading indicator while images are fetching
- Add error handling for failed API requests
- Open an image in a larger preview on click

## Author

**Zayed Shaikh**
GitHub: [github.com/zayedshaikh7](https://github.com/zayedshaikh7)
