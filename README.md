# Product Listing Application

A responsive product listing application built using React, Redux Toolkit, React Router, and Fake Store API. The application allows users to browse products, search, filter, sort, paginate results, and view detailed product information.

## Tech Stack

| Tool | Purpose |
|------|---------|
| React + Vite | UI framework & bundler |
| Redux Toolkit | State management |
| React Router | Client-side routing |
| Tailwind CSS | Styling |
| Fake Store API | Product data source |

## Features

- Product listing page with image, title, price, category, and rating
- Product details page
- Search functionality with debouncing
- Category-based filtering
- Price sorting (Low to High / High to Low)
- Pagination
- URL query parameter synchronization
- Responsive design
- Loading skeletons
- Error handling with retry option
- Empty state with filter reset

## Getting Started

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

Open:

```text
http://localhost:5173
```

## Folder Structure

```text
src/
├── components/
├── hooks/
├── pages/
├── redux/
│   ├── slices/
│   └── store.js
├── routes/
├── services/
├── utils/
├── App.jsx
└── main.jsx
```

## Design Decisions

- Redux Toolkit is used for centralized state management.
- Search, category, sort, and pagination states are managed globally.
- URL query parameters are synchronized with filter values.
- Search input uses debouncing to improve performance.
- Products are filtered, sorted, and paginated on the client side.
- Reusable components are used to keep the code modular and maintainable.
- Loading, error, and empty states improve user experience.

## API

Data is fetched from:

https://fakestoreapi.com

## Author

Shiv Shankar