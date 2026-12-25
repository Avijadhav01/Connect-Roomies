# Connect Roomies — Source-Code Knowledge Base

> **Purpose:** This document is a source-derived reference for the Connect Roomies application and its RAG chatbot.
>
> **Source scope:** The supplied backend ZIP (`connect-roomies-backend-main`) and frontend ZIP (`connect-roomie-frontend-main`) were inspected. Statements below describe code present in those archives, not assumptions about a deployed environment.
>
> **Security:** Secrets, credentials, tokens, environment-variable values, and private configuration values are intentionally excluded.

## 1. Project overview and purpose

**Connect Roomies** is a web application for discovering shared-room accommodation and connecting people who want to share a room. Users can browse room listings, view room and user details, save favorite rooms, send requests to join rooms, and communicate through chat. Users can create and manage their own room listings. A built-in RAG chatbot provides answers from documents stored in a vector database.

### Architecture visible in the source

- **Frontend:** React with Vite, React Router, Material UI, and Axios-based API services.
- **Backend:** Java Spring Boot REST application.
- **Persistence:** Spring Data JPA entities and repositories; the configured database vendor/production database is not asserted here.
- **Authentication:** Spring Security with stateless JWT authentication and BCrypt password encoding.
- **Images:** Cloudinary integration for profile and room images.
- **Real-time communication:** STOMP messaging over SockJS/WebSocket, with a simple `/topic` broker.
- **RAG:** Spring AI `ChatClient`, a `VectorStore` backed by Qdrant, PDF ingestion, text cleaning, chunking, embeddings, and similarity retrieval.
- **Frontend routing:** React Router `BrowserRouter`; pages are lazy-loaded and displayed under `Suspense`.

The frontend and backend are separate applications. The frontend API base URL and WebSocket URL are read from environment configuration; their values are not reproduced here.

## 2. Implemented application features

The following capabilities are represented in the inspected code:

1. Account registration and login.
2. JWT-protected application routes and backend endpoints.
3. Room listing, room detail retrieval, room creation, editing, and deletion.
4. Room search and filtering by text/location, rent range, and availability in the frontend search page.
5. Backend flexible room search by location, rent bounds, and availability.
6. Room member listing and member removal, including owner/self authorization checks in the service.
7. Room join requests with `PENDING`, `ACCEPTED`, and `REJECTED` states.
8. Owner request review and accept/reject actions.
9. Real-time notifications for room-request events.
10. Favorite room listing, checking, adding, removing, and toggling.
11. User profile viewing, editing, profile-image upload, and account deletion.
12. User/room membership lookup and leaving a room.
13. One-to-one room-associated chat, persisted message history, and read-state updates.
14. Online/offline presence notifications over WebSocket.
15. Roommate compatibility score displayed on the user-details page, calculated in frontend code from profile attributes.
16. A floating RAG chatbot component available in the frontend application.
17. PDF knowledge ingestion and vector retrieval endpoints in the backend.

A feature being present in the backend does not necessarily mean a dedicated frontend page or visible UI control exists for every related endpoint.

## 3. Registration and login

### Registration

**Frontend route:** `/register`  
**Backend endpoint:** `POST /api/auth/register`  
**Authentication:** Not required.

The frontend registration page calls `registerUser`, which sends a multipart request through the API service. The backend expects:

- A `user` request part containing JSON.
- An optional `image` multipart file.

The backend registration service:

1. Validates that name, email, and password are present and non-blank.
2. Checks whether the email already exists; an existing email produces a conflict response.
3. Trims the name and email.
4. Encodes the password with the configured BCrypt password encoder.
5. Copies registration fields including city, budget, smoking, pets, gender, gender preference, and bio when supplied.
6. Assigns the default role `ROLE_USER`.
7. Uploads an optional profile image through the Cloudinary service.
8. Saves the user and returns a `UserResponse`.

The registration service does not create a JWT as part of its returned registration response. The user should log in to obtain the authentication response/token.

### Login

**Frontend route:** `/login`  
**Backend endpoint:** `POST /api/auth/login`  
**Authentication:** Not required.

The frontend sends the login data to `/auth/login`. The backend authenticates the supplied email and password using Spring Security's `AuthenticationManager`. On success it loads the user, generates a JWT containing the user identity information, and returns an `AuthResponse` containing the token and user response.

The frontend API/authentication code stores the token and user data in browser local storage. Protected frontend routes check whether a token exists. The Axios API configuration attaches the stored bearer token to backend requests.

### Logout

The inspected frontend source should be treated as the authority for logout behavior. The application uses browser local storage for authentication state. No server-side session logout endpoint is defined in the inspected authentication controller. A logout operation therefore concerns clearing client-side authentication state; do not describe it as JWT revocation.

## 4. Frontend pages and actual routes

Routes below are taken from `src/App.jsx`. `ProtectedRoute` checks only for the presence of a `token` in local storage and redirects to `/login` when it is absent. It does **not** check the user's role.

| Page name | Actual route | Purpose | Authentication required | Required user role |
|---|---|---|---|---|
| Home | `/` | Public landing/home page. | No | None |
| Login | `/login` | Sign in using account credentials. | No | None |
| Register | `/register` | Create a user account. | No | None |
| Room Search | `/search-rooms` | Browse and filter room listings. | Yes — frontend token check | Any authenticated user; no route-level role check |
| Favorite Rooms | `/favorites` | View saved favorite rooms. | Yes — frontend token check | Any authenticated user; no route-level role check |
| Add Room | `/add-room` | Create a room listing. | Yes — frontend token check | Any authenticated user at route level; backend requires authentication |
| Edit Room | `/edit-room/:id` | Edit the room identified by `id`. | Yes — frontend token check | Any authenticated user at route level; backend service permits the room owner |
| Room Details | `/room-details/:id` | View details for a room identified by `id`; page code also supports room-related actions. | Yes — frontend token check | Any authenticated user; no route-level role check |
| Profile | `/profile` | View the logged-in user's profile. | Yes — frontend token check | Any authenticated user |
| Edit Profile | `/profile/edit` | Edit profile information and optionally upload a profile image. | Yes — frontend token check | Any authenticated user |
| User Details | `/user/:id` | View another user's profile and compatibility information. | Yes — frontend token check | Any authenticated user |
| Dashboard | `/dashboard` | Owner-oriented dashboard page. | Yes — frontend token check | No frontend role guard; page is owner-oriented |
| Owner Rooms | `/rooms` | View/manage rooms belonging to the logged-in owner. | Yes — frontend token check | No frontend role guard; backend data is scoped to current owner |
| Room Requests | `/requests` | View pending requests for rooms owned by the logged-in user and accept/reject them. | Yes — frontend token check | No frontend role guard; backend checks room ownership for decisions |
| Chat | `/chat/:roomId/:otherUserId` | Open a conversation associated with a room and another user. | Yes — frontend token check | Any authenticated user at route level; backend message service applies authorization |
| Not Found | `*` | Display the 404 page for unmatched frontend routes. | No route-level authentication | None |

**Route interpretation notes**

- `:id`, `:roomId`, and `:otherUserId` are dynamic route parameters, not literal values.
- The chatbot component is mounted globally in `App.jsx`; it is not a separate React Router page/route.
- `Navbar` is mounted above the route switch. The footer is included through `MainLayout` for the home/search/favorites route group.
- The frontend route guard does not enforce owner/admin roles. Actual resource-level restrictions are enforced in backend services for operations such as editing/deleting rooms and accepting/rejecting requests.
- The frontend has a catch-all `*` route for unmatched paths.

## 5. User roles and permissions

### Roles found in code

- **`ROLE_USER`:** Default role assigned during registration.
- **`ROLE_ADMIN`:** Recognized by backend security configuration and room deletion logic.

### Backend security rules

The Spring Security configuration specifies:

- `/api/auth/**` is permitted without authentication.
- `/api/admin/**` requires `ROLE_ADMIN`.
- `/api/users/**` requires either `ROLE_USER` or `ROLE_ADMIN`.
- `/ws/**` is permitted at the HTTP security matcher level; STOMP connection authentication is separately handled by `WebSocketAuthInterceptor`.
- `/api/knowledge/**`, `/api/embedding/**`, `/api/rag/**`, and `/health` are configured as permitted paths.
- Other requests require authentication.
- Sessions are stateless; the JWT filter is placed before the username/password authentication filter.

### Resource-level permissions observed

- A room owner can update their own room. The service rejects updates by a different user.
- A room owner can accept or reject requests for that owner's room. The request service checks the room owner ID.
- A room can be deleted by its owner or an admin.
- A user can remove themselves from a room, or the room owner can remove a member from that room.
- Profile read/update/delete operations for `/api/users/me` use the authenticated user's ID.
- The frontend's `ProtectedRoute` only checks token presence; it does not implement role-based route restrictions.

**Unverified:** The inspected frontend does not contain an admin dashboard or an explicit admin-only page. Although backend security recognizes `ROLE_ADMIN`, do not assume a complete admin user interface exists.

## 6. Room search and filtering

### Frontend search page

**Route:** `/search-rooms`  
**Source:** `src/pages/RoomSearch.jsx`

The page initially retrieves the room list using `GET /api/rooms` through `getRooms()`. The inspected page then filters and sorts the fetched data in the browser.

Filters and sorting implemented in this page:

- **Search text:** Matches a room title or location, case-insensitively.
- **City/location text:** Filters rooms whose location contains the entered city/location text, case-insensitively.
- **Rent range:** Keeps rooms whose rent is between the selected minimum and maximum values. The initial slider range in the page state is 0 to 20,000.
- **Available only:** When enabled, keeps rooms where `available === true`.
- **Sort by price:** `priceLow` sorts rent from low to high.
- **Sort by match:** `match` sorts by the room response's `matchScore` descending. The page defaults missing/falsy match scores to zero.
- **Sort by newest:** `newest` sorts by descending room ID.
- **Result count:** Displays the number of rooms remaining after filtering.

**Important distinction:** The visible search page's filtering is client-side after fetching all rooms. Do not claim that each UI filter makes a separate backend search request.

### Backend search capability

`RoomController` exposes `GET /api/rooms/search` with optional query parameters:

- `location`
- `min`
- `max`
- `available`

`RoomService.searchRoomsFlexible` supports location-only, rent-range-only, availability-only, all-four-criteria, and no-filter cases. The repository methods used for location searches are case-insensitive. Rent is filtered between minimum and maximum values.

The frontend room service also contains helper calls for location, rent, and availability endpoints. The inspected `RoomController` does not declare matching `/location/{location}`, `/rent`, or `/available` mappings. Treat those helper endpoint paths as **unverified/not confirmed by the supplied backend controller**; they are not needed for the currently inspected RoomSearch page.

### Roommate compatibility score

The `UserDetails` frontend page calculates a compatibility score locally using the current user's local-storage profile and the viewed user's profile. The score considers city, budget difference, gender preference, age difference, food preference, cleanliness, smoking, pets, drinking, occupation, preferred room type, and furnished preference. It caps the result at 100 and labels it Excellent (80+), Good (60+), Moderate (40+), or Low (below 40).

This is a frontend profile-to-profile compatibility calculation. It should not be described as a backend AI recommendation engine.

## 7. Property listing and management

The backend `Room` model contains these fields:

- Basic listing: title, description, rent, location, availability, image URL.
- Room attributes: room type, furnished flag, amenities, food preference, smoking allowed, pets allowed, preferred gender, total capacity, available slots.
- Ownership and membership: owner and member users.

The model includes validation constraints for required title/description/location/room type, positive rent, and capacity/slot bounds.

### Listing operations

- **Create:** `POST /api/rooms`, multipart request with a `room` part and optional `image` part. The authenticated user is assigned as owner. Optional image upload is handled through Cloudinary.
- **List all:** `GET /api/rooms`.
- **Get one:** `GET /api/rooms/{id}`.
- **Search:** `GET /api/rooms/search`.
- **Update:** `PUT /api/rooms/{id}`. The service checks that the authenticated user is the room owner.
- **Delete:** `DELETE /api/rooms/{id}`. The service allows the owner or admin. It removes associated room requests, favorites, and messages; clears users' room membership; deletes the room; and attempts to delete the associated Cloudinary image.
- **Owner's listings:** `GET /api/users/my-rooms` returns rooms owned by the authenticated user.
- **Room members:** `GET /api/rooms/{roomId}/members`.
- **Remove member:** `DELETE /api/rooms/{roomId}/members/{userId}`. The service allows the owner or the member themselves.

### Joining a room

The application uses a request/approval workflow rather than treating a request as immediate membership:

1. A user sends a room request.
2. The request is stored with status `PENDING`.
3. The owner can view requests for their listings.
4. The owner accepts or rejects a request.
5. On acceptance, the service assigns the requester to the room, records `joinedAt`, and changes the request status to `ACCEPTED`.
6. On rejection, the request status becomes `REJECTED`.

A requester who already belongs to a room cannot send another room request. A duplicate pending request is rejected. The service can reset an existing non-pending request to pending when the requester sends another request.

The room model contains `available`, `totalCapacity`, and `availableSlots`. The inspected request-acceptance service assigns the user to the room; it does not visibly decrement `availableSlots` or update `available` in that method. Do not claim automatic capacity updates unless verified elsewhere.

## 8. Communication features

### Room-associated direct chat

The chat page route is `/chat/:roomId/:otherUserId`.

Frontend code uses:

- REST API to load message history.
- REST API to mark messages as read.
- SockJS and STOMP for real-time message delivery.
- A conversation key built from room ID and the two user IDs in ascending order.
- WebSocket destination `/app/chat.send` for sending.
- Topic `/topic/chat/{conversationKey}` for receiving conversation messages.

Backend `ChatController` receives STOMP messages at `/app/chat.send`, obtains the sender identity from the authenticated WebSocket principal, delegates message persistence to `MessageService`, and broadcasts the saved response to the conversation topic.

REST message endpoints:

- `GET /api/messages/rooms/{roomId}/chat/{userId}` — load conversation history.
- `PUT /api/messages/rooms/{roomId}/chat/{userId}` — mark messages as read.

The `Message` entity stores room, sender, receiver, content, sent time, and read state.

### Online/offline status

The backend WebSocket event listener records connection/disconnection state through `OnlineUserService` and broadcasts status to `/topic/status/{userId}`. The chat frontend subscribes to the other user's status topic. A REST endpoint also exists at `GET /api/users/{id}/online`.

### Room-request notifications

The frontend subscribes to `/topic/room-requests/{userId}`. The backend sends notifications when a request is submitted and when it is accepted or rejected. The request service/controller uses notification event types such as `REQUEST_SENT`, `REQUEST_ACCEPTED`, and `REQUEST_REJECTED`.

### RAG chatbot

The chatbot component is mounted globally in the frontend. Its service sends a query to `POST /api/rag/chat`.

The backend chatbot flow:

1. Receives the question.
2. Retrieves up to five relevant documents from the vector store.
3. Returns the fixed insufficient-information response if no relevant documents remain.
4. Joins retrieved document text into a context.
5. Prompts the configured chat model to answer using only that context and not invent information.
6. Returns the answer and source metadata (including source name and page number when available).

The retrieval service filters similarity results using a maximum distance of `0.45` and requires a distance metadata value to be present.

### Knowledge ingestion and retrieval endpoints

- `POST /api/knowledge/upload` — accepts a PDF multipart file, checks that it is non-empty and has PDF content type, then ingests it.
- `POST /api/rag/retrieve` — retrieves matching documents for a query; accepts `query` and `topK` (defaults to 3 when the supplied value is not positive).
- `/api/embedding/**` is permitted by security configuration; exact functionality should be checked against the relevant embedding controller before exposing it as a user-facing feature.

PDF ingestion code reads PDF pages, adds source metadata, cleans extracted text, chunks it, and stores chunks in the vector store. The chunker is configured for 800-token chunks and filters out chunks shorter than 100 characters after splitting.

**Unverified:** The supplied code establishes backend PDF ingestion and retrieval endpoints, but does not establish that ordinary end users can upload knowledge PDFs through the visible frontend. The knowledge-upload endpoint is permitted by the shown security configuration; deployment-level access restrictions are not established by these source files.

## 9. User profile management

The `User` model includes:

- Basic identity: name, email, password (excluded from user response serialization), role.
- Preferences: city, budget, age, gender, gender preference.
- Lifestyle: smoking, pets, drinking, food preference, cleanliness level, occupation.
- Room preferences: preferred room type and furnished preference.
- Profile information: bio and profile image URL.
- Room association and join date.

### Profile operations

- `GET /api/users/me` — retrieve the current user's profile.
- `PUT /api/users/me` — update profile data using multipart form data with a `user` JSON part and optional `image` part.
- `DELETE /api/users/me` — delete the current user's account.
- `GET /api/users/{id}` — retrieve a user's public response by ID.
- `GET /api/users/my-room` — retrieve the current user's assigned room.
- `GET /api/users/my-rooms` — retrieve rooms owned by the current user.
- `PUT /api/users/leave-room` — leave the current room.
- `GET /api/users/{id}/online` — check online status.

The update service supports changes to name, email, password, city, budget, age, gender, gender preference, lifestyle preferences, occupation, room preferences, bio, and optional profile image. A supplied new password is BCrypt-encoded before storage. Email changes are checked for duplicates.

## 10. Favorites

Favorites are associated with a user and a room.

Backend endpoints:

- `GET /api/favorites` — list current user's favorites.
- `GET /api/favorites/check/{roomId}` — check whether a room is favorited.
- `POST /api/favorites/{roomId}` — add a favorite.
- `DELETE /api/favorites/{roomId}` — remove a favorite.
- `POST /api/favorites/toggle/{roomId}` — toggle favorite state.

The frontend Favorite Rooms page uses the favorites service. The frontend service also contains helper paths `/favorites/add/{roomId}`, `/favorites/remove/{roomId}`, and `/favorites/{favoriteId}`; these exact paths are not declared in the inspected `FavoriteController` and are therefore **unverified** against this backend.

## 11. Frequently asked questions

### What is Connect Roomies?
It is a room-sharing application for browsing room listings, requesting to join rooms, managing listings, and connecting with other users.

### Do I need an account to search for rooms?
The `/search-rooms` frontend route is protected by the token-based route guard. A user must be logged in to open it.

### How do I create an account?
Open `/register`, submit the registration form, and optionally provide a profile image. The backend creates a `ROLE_USER` account.

### Does registration automatically log me in?
The registration endpoint returns a user response, not the JWT login response. Login through `/login` to receive the authentication token.

### How do I log in?
Open `/login` and submit the registered email and password. On success the backend returns a JWT and user data.

### How do I find rooms within my budget?
Open `/search-rooms`, set the rent range, and optionally use the search/location fields and availability filter. The page filters the fetched room list in the browser.

### Can I save a room?
Yes. The favorites functionality supports adding, removing, checking, toggling, and listing favorite rooms. The `/favorites` page requires login.

### Does sending a room request immediately add me to the room?
No. A request is initially `PENDING`. The room owner must accept it. The backend assigns the user to the room when the request is accepted.

### Who can accept or reject a room request?
The owner of the room associated with the request. The backend service checks the owner ID before accepting or rejecting.

### Can I list my own room?
Yes. The `/add-room` page creates a listing. The backend associates the authenticated user as its owner.

### Can I edit or delete any room?
No. The backend permits updates by the room owner. Deletion is permitted to the owner or an admin.

### Can I update my profile picture?
The profile update endpoint accepts an optional image file and sends it to the Cloudinary service.

### Can users chat?
The application includes room-associated chat with persisted message history and real-time STOMP/SockJS delivery.

### Can I see whether another user is online?
The backend provides an online-status endpoint and WebSocket status topics. The chat frontend subscribes to the other participant's status topic.

### What does the compatibility score mean?
The User Details page computes a score from profile and lifestyle similarities. It is calculated in frontend code; it is not shown as an AI-generated score.

### What does the chatbot use to answer?
The backend retrieves relevant text chunks from Qdrant and sends that retrieved context to the configured chat model. The prompt instructs the model to use only the retrieved context. If retrieval finds no relevant documents, the backend returns: `I don't have enough information to answer that.`

### Can the chatbot answer anything about the application?
Only when the ingested/retrieved knowledge contains the answer. The backend explicitly instructs it not to use outside knowledge or make up information.

### Can I upload PDFs to the knowledge base?
A backend PDF upload endpoint exists at `/api/knowledge/upload`. A user-facing PDF upload workflow is not established by the inspected frontend routes.

## 12. Step-by-step user navigation

### A. Create an account and sign in

1. Open the application root `/`.
2. Choose the registration link/action to open `/register`.
3. Enter the required name, email, and password; complete any optional fields shown by the registration form.
4. Submit the form. An optional profile image can be included.
5. Open `/login`.
6. Enter the registered email and password and submit.
7. After successful login, the frontend stores the returned authentication data in local storage.

### B. Search for a room

1. Sign in.
2. Open `/search-rooms`.
3. Enter a title or location keyword in the search field.
4. Optionally enter a city/location filter.
5. Adjust the rent slider.
6. Enable the available-only checkbox if only available listings are wanted.
7. Select a sort option such as price low-to-high, match score, or newest.
8. Open a room card to navigate to `/room-details/:id`.

### C. Save and revisit a favorite room

1. Sign in and open a room from search results.
2. Use the favorite control exposed by the room UI, if available for that listing.
3. Open `/favorites` to view saved rooms.
4. Remove a favorite using the available favorite control.

The favorite service and backend operations exist. Exact button placement and labels depend on the page component and should not be assumed from the service alone.

### D. Request to join a room

1. Sign in.
2. Open a room detail page at `/room-details/:id`.
3. Use the room-request action provided by that page.
4. The request is created with `PENDING` status.
5. The room owner receives a real-time request notification when connected.
6. The requester can view request status where the room-detail UI exposes it.

### E. Manage room requests as an owner

1. Sign in using the account that owns the listing.
2. Open `/requests`.
3. Review the pending requests displayed by the page.
4. Use **Profile** to open `/user/:id` for the requester or **Room** to open `/room-details/:id`.
5. Select **Accept** or **Reject**.
6. The backend verifies that the current user owns the room and sends a status notification to the requester.

### F. Create and manage a room listing

1. Sign in.
2. Open `/add-room`.
3. Enter the room information requested by the form and optionally select an image.
4. Submit to create the listing under the current account.
5. Open `/rooms` to view the current user's room listings.
6. Open the relevant room's edit action to navigate to `/edit-room/:id`.
7. The backend only allows the owner to update the room. Deletion is restricted to the owner or an admin.

### G. View and edit a profile

1. Sign in.
2. Open `/profile`.
3. Choose the profile edit action to open `/profile/edit`.
4. Update the fields and optionally upload a profile image.
5. Submit the form to update the current user's profile.

### H. Chat with another user

1. Open a room or user context that exposes a chat action.
2. Navigate to `/chat/:roomId/:otherUserId`.
3. The page loads the conversation history through the message REST endpoint.
4. Send a message; the frontend publishes it through STOMP to `/app/chat.send`.
5. Incoming messages are received from the conversation topic.
6. The page can mark messages as read and observe the other user's online/offline status.

The exact UI action that opens a chat should be confirmed in the relevant page component; the route and chat services are present in source.

### I. Use the RAG chatbot

1. Open the application.
2. Use the globally mounted chatbot bubble/window.
3. Enter a question and submit it.
4. The frontend sends the query to `/api/rag/chat`.
5. The backend retrieves relevant Qdrant chunks and generates an answer from the retrieved context.
6. If no relevant chunks are found, the backend returns the insufficient-information message.

## 13. Important implementation details and limitations for the RAG assistant

Use these rules when answering application questions:

- Prefer the facts in this knowledge base and the source code over assumptions.
- Do not claim that a page is role-restricted merely because its name suggests an owner workflow. The frontend route guard checks token presence only.
- Distinguish frontend filtering from backend filtering. The search page currently filters the fetched room list in the browser.
- Do not claim that registration issues a JWT; login does.
- Do not claim that a join request immediately joins a room; owner acceptance performs the membership assignment.
- Do not claim that capacity/available-slot counters are automatically decremented by the acceptance method.
- Do not describe the compatibility score as AI/ML-generated; the calculation is explicit frontend JavaScript.
- Do not claim that end users can upload knowledge PDFs through the visible UI. The backend upload endpoint exists, but no corresponding frontend page was identified.
- Do not claim JWT revocation on logout; no logout endpoint is present in the inspected authentication controller.
- Do not expose passwords, JWT values/secrets, database credentials, API keys, environment values, or private configuration.
- If a question concerns an endpoint whose frontend service path does not match a backend controller mapping, state that it is unverified rather than guessing.
- If the code does not establish an answer, say that the functionality is unverified in the supplied source.

## 14. Source files inspected

### Frontend

- `src/App.jsx` — route definitions and global chatbot mounting.
- `src/components/ProtectedRoute.jsx` — token-presence route guard.
- `src/api/api.js` — API client configuration.
- `src/pages/` — page implementations for home, authentication, room search/details/management, favorites, profile, owner dashboard/rooms/requests, user details, and chat.
- `src/services/` — authentication, room, user, favorites, room-request, message, WebSocket, and chatbot service calls.
- `src/components/genAI/chatbot/` — chatbot interface components.

### Backend

- `config/SecurityConfig.java` — backend authorization rules and stateless security configuration.
- `controller/AuthController.java`, `RoomController.java`, `UserController.java`, `FavoriteController.java`, `RoomRequestController.java`, `MessageController.java`, and `ChatController.java` — REST/STOMP entry points.
- `service/AuthService.java`, `RoomService.java`, `UserService.java`, `RoomRequestService.java`, `FavoriteService.java`, and message services — business logic.
- `model/User.java`, `Room.java`, `RoomRequest.java`, `Favorite.java`, and `Message.java` — persistence models.
- `security/JwtFilter.java`, `JwtUtil.java`, and `CustomUserDetailsService.java` — JWT authentication support.
- `config/WebSocketConfig.java`, `WebSocketAuthInterceptor.java`, and `WebSocketEventListener.java` — real-time transport and presence.
- `rag/controller/`, `rag/service/`, `rag/ingestion/`, and `rag/embedding/` — RAG endpoints and pipeline.

---
**Document status:** Generated from the two supplied source archives. Items explicitly marked **Unverified** require additional source or deployment evidence before being presented as implemented behavior.
