# React Products App

A simple React web application that fetches and displays product data from the DummyJSON API.

## Features

- **Product List**: Display products with title, description, thumbnail, price, stock, and discounted price
- **Pagination**: Navigate through products using Next/Previous buttons (12 items per page)
- **Sorting**: Sort products by title, price, or stock in ascending/descending order
- **Product Details**: Click on any product to view detailed information
- **Image Carousel**: View multiple product images using Swiper
- **Responsive Design**: Mobile-friendly interface with purple theme
- **Error Handling**: Proper error handling for API requests

## Technologies Used

- **React** - UI framework
- **Vite** - Build tool and development server
- **React Router DOM** - Client-side routing
- **Zustand** - State management
- **Axios** - HTTP client for API requests
- **React Paginate** - Pagination component
- **Swiper** - Image carousel component

## API

The application uses the DummyJSON Products API:
- Base URL: `https://dummyjson.com/products`
- Supports pagination with `limit` and `skip` parameters
- Supports sorting with `sortBy` and `order` parameters

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Open your browser and navigate to the displayed URL (usually http://localhost:5173)

## Project Structure

```
src/
├── components/
│   ├── ProductList.jsx    # Main product listing page
│   ├── ProductCard.jsx    # Individual product card component
│   └── ProductDetail.jsx  # Product detail page with image carousel
├── services/
│   └── api.js            # API service functions
├── store/
│   └── productsStore.js  # Zustand store for state management
├── App.jsx               # Main app component with routing
├── App.css              # Global styles with purple theme
└── main.jsx             # Entry point

## Functionality

### Main Page
- Displays 12 products per page
- Sorting dropdown with options for title, price, and stock
- Pagination controls to navigate between pages
- Click any product to view details

### Product Detail Page
- Shows all product information
- Image carousel for multiple product images
- Back button to return to main list
- Responsive design for mobile devices

### Error Handling
- Loading states for API requests
- Error messages for failed requests
- Retry functionality for failed operations

## Styling

The application uses a modern purple-themed design with:
- Gradient background
- Card-based layout
- Smooth hover animations
- Responsive grid system
- Mobile-optimized interface
```