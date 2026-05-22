# Zoronal Reviews — MERN Frontend

React + TailwindCSS frontend for the Zoronal Company Review & Rating platform.

## Tech Stack
- **React 18** with Vite
- **TailwindCSS** for styling
- **Axios** for API calls
- **React Router v6** for routing

---

## Folder Structure

```
src/
├── api/
│   ├── axios.js          # Axios instance + interceptors
│   ├── company.api.js    # Company CRUD API functions
│   ├── review.api.js     # Review CRUD + Like API functions
│   └── index.js          # Re-exports
│
├── components/
│   ├── common/
│   │   ├── Navbar.jsx        # Sticky top navigation
│   │   ├── StarRating.jsx    # Reusable star rating (read + interactive)
│   │   ├── Loader.jsx        # Loading spinner
│   │   ├── EmptyState.jsx    # Empty list state
│   │   └── Toast.jsx         # Success/error toast
│   │
│   ├── company/
│   │   ├── CompanyCard.jsx   # Card shown in listing grid
│   │   └── CompanyForm.jsx   # Add/Edit company form with logo upload
│   │
│   └── review/
│       ├── ReviewCard.jsx    # Single review display (like, share)
│       └── ReviewForm.jsx    # Add review form with star rating
│
├── hooks/
│   ├── useCompanies.js   # Fetches companies list + single company
│   ├── useReviews.js     # Fetches reviews, handles like
│   └── useDebounce.js    # Debounce hook for search
│
├── pages/
│   ├── CompanyListPage.jsx   # / — Company listing + search/filter
│   ├── AddCompanyPage.jsx    # /companies/add — Add company
│   ├── CompanyDetailPage.jsx # /companies/:id — Detail + reviews
│   └── NotFoundPage.jsx      # 404
│
├── utils/
│   └── helpers.js        # formatDate, getInitials, truncate, etc.
│
├── App.jsx               # Router setup
├── main.jsx              # Entry point
└── index.css             # Tailwind + global styles
```

---

## Setup

### 1. Install dependencies
```bash
npm install
```

### 2. Configure environment
```bash
cp .env.example .env
# Edit .env and set your backend URL:
# VITE_API_URL=http://localhost:5000/api
```

### 3. Start development server
```bash
npm run dev
```

App runs on http://localhost:5173

---

## Expected Backend API Endpoints

### Companies
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/companies` | List all companies (query: `search`, `sortBy`) |
| GET | `/api/companies/:id` | Get company by ID |
| POST | `/api/companies` | Create company (multipart/form-data) |
| PUT | `/api/companies/:id` | Update company (multipart/form-data) |
| DELETE | `/api/companies/:id` | Delete company |

### Reviews
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/companies/:id/reviews` | Get reviews for company (query: `sortBy`) |
| GET | `/api/companies/:id/reviews/:reviewId` | Get single review |
| POST | `/api/companies/:id/reviews` | Create review |
| PUT | `/api/companies/:id/reviews/:reviewId` | Update review |
| DELETE | `/api/companies/:id/reviews/:reviewId` | Delete review |
| POST | `/api/companies/:id/reviews/:reviewId/like` | Like a review |

### Company Request Body (FormData)
```
name, location, city, foundedOn, description, logo (file)
```

### Review Request Body (JSON)
```json
{
  "fullName": "John Doe",
  "subject": "Great place to work",
  "reviewText": "Excellent culture and work-life balance.",
  "rating": 4
}
```

---

## Build for Production
```bash
npm run build
```
Output in `dist/` directory.
