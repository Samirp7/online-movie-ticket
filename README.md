# CineView — Online Movie Booking System (Frontend)

A modular React + Vite + Tailwind CSS movie ticket booking application featuring an interactive **First-Person 3D Seat-to-Screen View Simulator** (`SeatPovViewport`) so users can preview the exact screen perspective, viewing angle, neck tilt, and foreground stadium seating before booking.

## Project Structure

```text
cineview-frontend/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── vercel.json                  # SPA routing rules for Vercel
├── .env.example                 # Environment config for backend API URL
└── src/
    ├── main.jsx                 # React DOM entry point
    ├── index.css                # Tailwind directives & custom utilities
    ├── App.jsx                  # Top-level view router & state orchestrator
    ├── data/
    │   └── mockCinemaData.js    # Movies, theaters, showtimes, halls & pricing tiers
    ├── services/
    │   └── cinemaApi.js         # Backend-ready API client (auto-falls back to mock data)
    ├── utils/
    │   └── seatPerspective.js   # 3D auditorium geometry & sightline telemetry math
    ├── components/
    │   ├── Navbar.jsx           # Header, theater selector, search & bookings counter
    │   ├── MovieCard.jsx        # Movie card with procedural SVG poster art
    │   ├── SeatMap.jsx          # Interactive 9x12 auditorium seat map
    │   ├── SeatPovViewport.jsx  # Live 3D seat-to-screen simulator & telemetry HUD
    │   └── TicketModal.jsx      # Digital E-Ticket & QR code modal
    └── pages/
        ├── HomePage.jsx         # Featured hero banner, filters & movie catalog
        ├── BookingPage.jsx      # 3-step booking flow (Showtime -> Seat Map + POV -> Checkout)
        └── MyBookingsPage.jsx   # Saved tickets management
```

## Run Locally

```bash
npm install
npm run dev
```

## Deploy to Vercel

1. Push this `cineview-frontend` folder to a GitHub repository.
2. Import the repository in [Vercel](https://vercel.com).
3. Vercel automatically detects **Vite** (`npm run build` -> `dist/`). Click **Deploy**.

## Connecting Your Backend Later

Open `src/services/cinemaApi.js` and set `VITE_API_BASE_URL` in `.env` (e.g., `VITE_API_BASE_URL=http://localhost:5000/api`). All components already consume async methods from `cinemaApi.js`, expecting these REST endpoints:

- `GET /api/movies` — Returns list of now-showing and coming-soon movies
- `GET /api/theaters` — Returns theater locations
- `GET /api/showtimes?movieId=&theaterId=&date=` — Returns halls and showtimes
- `GET /api/showtimes/:showtimeId/seats` — Returns occupied seat IDs (e.g. `["D5", "D6"]`)
- `POST /api/bookings` — Creates a booking and locks seats
- `GET /api/bookings` — Fetches user bookings
- `DELETE /api/bookings/:bookingId` — Cancels a booking
