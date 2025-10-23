# Bus Ticket Frontend (Vite + React + TS)

- **API base**: configurable via `VITE_API_BASE_URL` (default `http://localhost:8081`).
- **Mapped to backend** controllers in `src/main/java/com/Man10h/BusTicket/controller/` with DTOs in `model/dto` and responses in `model/response`.

## Scripts
- **dev**: start dev server on 5173
- **build**: type-check and build
- **preview**: preview production build

## Setup
```bash
cd fe
copy .env.example .env
npm install
npm run dev
```

## Auth
- Bearer token (if present in `localStorage.access_token`) is sent with all requests.
- Use `/home/getAllToken` and `/home/getToken` from backend to manage tokens.

### Keycloak Login Flow
- Configure `.env` (already filled in `.env.example`):
  - `VITE_KEYCLOAK_BASE` (default `http://localhost:8080`)
  - `VITE_KEYCLOAK_REALM=bus_ticket`
  - `VITE_KEYCLOAK_CLIENT_ID=bus_ticket`
  - `VITE_OAUTH_REDIRECT_URI=http://localhost:5173/login/oauth2/code/bus_ticket`
- In the app header, click **Login** to redirect to Keycloak.
- After successful login, Keycloak redirects to `/login/oauth2/code/bus_ticket` where the app exchanges the `code` via `POST /home/getAllToken` and stores `access_token` and `refresh_token` in localStorage.
- **Logout** clears tokens.

## Pages
- **Home**: search trips via `/home/findTripByQuery`, view cards, paginate.
- **Trip Detail**: load `/home/findTripById?tripId=`.
- **Profile**: call `/customer/profile` (requires Authorization).
- **Manager**: `/manager` list buses, create/edit bus, create/edit trip. Uses endpoints under `/manager/*`.

## Services
- `src/services/homeApi.ts`
- `src/services/customerApi.ts`
- `src/services/managerApi.ts`
- `src/services/authApi.ts`

## Types
- DTOs in `src/types/dto.ts`
- Responses in `src/types/response.ts`

