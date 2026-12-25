\# 🏠 Connect Roomies – Smart Room \& Flatmate Finder



\*\*Connect Roomies\*\* is a full-stack web application designed to simplify the process of finding rental rooms, discovering compatible flatmates, and connecting property owners with potential tenants.



The platform provides a centralized solution where users can explore available rooms, publish property listings, communicate through real-time messaging, and get intelligent assistance through an AI-powered chatbot.



Built using \*\*Java, Spring Boot, React, and MySQL\*\*, the application combines secure authentication, real-time communication, cloud-based image storage, and Retrieval-Augmented Generation (RAG) to deliver a seamless room-finding experience.



\---



\## 🌐 Live Application



\- \*\*Frontend:\*\* \[Connect Roomies](https://connect-roomie-frontend.vercel.app/)

\- \*\*Backend API:\*\* \[Spring Boot Backend](https://connect-roomies-backend-1.onrender.com)

\- \*\*Frontend Repository:\*\* \[GitHub Repository](https://github.com/Avijadhav01/connect-roomie-frontend)



\---



\## 📌 Problem Statement



Finding suitable rental accommodation and compatible flatmates is often a challenging and time-consuming process. People frequently depend on multiple platforms, social media groups, brokers, and personal contacts to find available rooms or potential roommates.



Existing approaches often lack a centralized platform for managing room listings, communicating with property owners, tracking rental requests, and finding compatible flatmates.



Additionally, users may face difficulties verifying listing availability, getting timely responses, and accessing relevant information about rental properties.



\*\*The proposed system aims to develop a centralized web-based platform that connects room seekers, property owners, and potential flatmates while simplifying the room discovery and rental inquiry process.\*\*



\## 💡 Motivation



The motivation behind developing Connect Roomies is to make room hunting and flatmate discovery easier, faster, and more convenient.



The project focuses on addressing common accommodation-related challenges by:



\- Providing a single platform for room seekers and property owners.

\- Reducing dependency on traditional brokers and scattered online sources.

\- Making communication between users easier through real-time messaging.

\- Improving the room discovery experience with advanced search and filtering.

\- Providing intelligent assistance through an AI-powered chatbot.

\- Making rental requests and their status easier to manage and track.



\---



\## ✨ Key Features



\### 👤 1. Authentication \& User Management

\- Secure user registration and login.

\- Stateless authentication using JSON Web Tokens (JWT).

\- Password encryption using Spring Security.

\- Role-based access control with USER and ADMIN roles.

\- User profile viewing and updating.



\### 🏠 2. Room Listing \& Management

\- Create, view, update, and delete room listings.

\- Upload and manage property images using Cloudinary.

\- Search rooms based on location, price, availability, and room type.

\- View detailed information about available properties.



\### ❤️ 3. Favorites \& Bookmark System

\- Save preferred room listings.

\- View and manage bookmarked properties.

\- Easily revisit interesting accommodation options.



\### 📩 4. Room Request Management

\- Send requests to property owners for joining a room.

\- Owners can review incoming requests.

\- Accept or reject room requests.

\- Track request status: PENDING, ACCEPTED, and REJECTED.



\### 💬 5. Real-Time Chat \& Notifications

\- One-to-one messaging between users and property owners.

\- Real-time communication using WebSockets.

\- STOMP protocol over SockJS.

\- Online/offline user presence tracking.

\- Instant messaging and notification events.

\- JWT-based WebSocket connection authentication.

\- Message history and read-status tracking.



\### 🤖 6. AI-Powered Chatbot (RAG)

\- Integrated AI assistant for answering platform-related questions.

\- Retrieval-Augmented Generation (RAG) architecture.

\- Automatic PDF document ingestion and text chunking.

\- Generate vector embeddings from knowledge documents.

\- Store and retrieve relevant information using Qdrant Vector Database.

\- Provide context-aware responses using retrieved information.



\### 📊 7. User Dashboard

\- Manage personal room listings.

\- View received and sent room requests.

\- Track listing and request information.

\- Manage profile details and favorite rooms.



\---



\## 🛠️ Technology Stack



\### Frontend

| Technology | Purpose |

|---|---|

| React.js | Frontend development |

| Vite | Development and build tool |

| Tailwind CSS | UI styling |

| React Router DOM | Client-side routing |

| Axios | REST API communication |

| SockJS Client | WebSocket connection |

| STOMP.js | Real-time messaging |



\### Backend

| Technology | Purpose |

|---|---|

| Java 21+ | Backend programming language |

| Spring Boot 3 | Backend framework |

| Spring Security | Authentication and authorization |

| JWT (JJWT) | Token-based authentication |

| Spring Data JPA | Database operations |

| Hibernate | ORM framework |

| MySQL | Relational database |

| Spring WebSocket | Real-time communication |

| STOMP \& SockJS | Messaging protocol and fallback |

| Maven | Dependency management and build |



\### AI \& Cloud Technologies

| Technology | Purpose |

|---|---|

| Retrieval-Augmented Generation (RAG) | Context-aware AI responses |

| Qdrant | Vector database |

| Embeddings | Semantic document representation |

| Cloudinary | Cloud-based image storage |

| Docker | Application containerization |

| Render | Backend deployment |

| Vercel | Frontend deployment |



\---



\## 🏗️ System Architecture



Connect Roomies follows a client-server architecture.



1\. \*\*Frontend (React):\*\* Provides the user interface for authentication, room discovery, listing management, messaging, and AI assistance.

2\. \*\*Backend (Spring Boot):\*\* Handles business logic, REST APIs, authentication, authorization, and WebSocket communication.

3\. \*\*Database (MySQL):\*\* Stores user accounts, room listings, favorites, messages, and room requests.

4\. \*\*Cloudinary:\*\* Stores uploaded room and property images.

5\. \*\*Qdrant:\*\* Stores vector embeddings for semantic retrieval.

6\. \*\*RAG Pipeline:\*\* Retrieves relevant knowledge and generates contextual responses through the integrated AI model.



\### Application Workflow



```text

&#x20;            USER

&#x20;              |

&#x20;              v

&#x20;      REACT FRONTEND

&#x20;              |

&#x20;      -----------------

&#x20;      |               |

&#x20;      v               v

&#x20;   REST APIs       WebSocket

&#x20;      |               |

&#x20;      v               v

&#x20;  SPRING BOOT     REAL-TIME CHAT

&#x20;      |

&#x20;  ---------------

&#x20;  |       |     |

&#x20;  v       v     v

&#x20;MySQL  Cloudinary  RAG Pipeline

&#x20;                      |

&#x20;                      v

&#x20;                   Qdrant

&#x20;                      |

&#x20;                      v

&#x20;                 AI RESPONSE

```



\---



\## 📂 Project Structure



```text

connect-roomies/

│

├── frontend/

│   ├── public/

│   ├── src/

│   │   ├── api/

│   │   ├── components/

│   │   │   └── genAI/

│   │   ├── pages/

│   │   ├── services/

│   │   ├── utils/

│   │   ├── App.jsx

│   │   └── main.jsx

│   ├── package.json

│   └── vite.config.js

│

├── backend/

│   ├── src/

│   │   ├── main/

│   │   │   ├── java/com/avi/connect\_roomies/

│   │   │   │   ├── config/

│   │   │   │   ├── controller/

│   │   │   │   ├── dto/

│   │   │   │   ├── exception/

│   │   │   │   ├── model/

│   │   │   │   ├── rag/

│   │   │   │   ├── repository/

│   │   │   │   ├── security/

│   │   │   │   ├── service/

│   │   │   │   └── util/

│   │   │   └── resources/

│   │   │       ├── application.properties

│   │   │       └── knowledge/

│   │   └── test/

│   ├── Dockerfile

│   ├── pom.xml

│   └── mvnw

│

└── README.md

```



\---



\## ⚙️ Installation \& Setup



\### Prerequisites



Make sure the following tools are installed:



\- Java 21 or later

\- Node.js 18 or later

\- MySQL

\- Maven (optional, as Maven Wrapper is included)

\- Git



\### 1. Clone the Repository



```bash

git clone <YOUR\_MAIN\_REPOSITORY\_URL>

cd connect-roomies

```



\### 2. Backend Setup



Navigate to the backend directory:



```bash

cd backend

```



Configure the required environment variables in your environment or application configuration:



```properties

SPRING\_DATASOURCE\_URL=jdbc:mysql://localhost:3306/connect\_roomies

SPRING\_DATASOURCE\_USERNAME=your\_username

SPRING\_DATASOURCE\_PASSWORD=your\_password



JWT\_SECRET=your\_jwt\_secret



CLOUDINARY\_CLOUD\_NAME=your\_cloud\_name

CLOUDINARY\_API\_KEY=your\_api\_key

CLOUDINARY\_API\_SECRET=your\_api\_secret



QDRANT\_URL=your\_qdrant\_url

QDRANT\_API\_KEY=your\_qdrant\_api\_key

```



Add any additional AI provider credentials required by your RAG configuration.



Run the application:



\*\*Windows:\*\*

```bash

mvnw.cmd spring-boot:run

```



\*\*Linux/macOS:\*\*

```bash

./mvnw spring-boot:run

```



Backend will run at:



```text

http://localhost:8080

```



\### 3. Frontend Setup



Open another terminal and navigate to the frontend directory:



```bash

cd frontend

```



Install dependencies:



```bash

npm install

```



Create a `.env` file in the frontend root directory:



```env

VITE\_API\_BASE\_URL=http://localhost:8080/api

VITE\_WS\_URL=http://localhost:8080/ws

```



Start the development server:



```bash

npm run dev

```



Frontend will run at:



```text

http://localhost:5173

```



\---



\## 🔐 Security



\- JWT-based stateless authentication.

\- Password hashing using Spring Security.

\- Role-based authorization.

\- Protected REST API endpoints.

\- Custom authentication and authorization exception handling.

\- JWT validation for WebSocket connections.

\- Environment-based configuration for sensitive credentials.



\---



\## 🚀 Future Enhancements



\- Advanced flatmate compatibility matching.

\- Location-based room recommendations using maps.

\- Email and push notifications.

\- Online payment and rental management integration.

\- Advanced AI-based room recommendations.

\- Improved listing verification and reporting mechanisms.



\---



\## 👨‍💻 Project Information



\*\*Project Name:\*\* Connect Roomies  

\*\*Project Type:\*\* Full-Stack Web Application  

\*\*Backend:\*\* Java, Spring Boot  

\*\*Frontend:\*\* React.js  

\*\*Database:\*\* MySQL  

\*\*AI Integration:\*\* RAG with Qdrant  



\---



\## 🤝 Contributing



Contributions, suggestions, and improvements are welcome.



If you would like to contribute, fork the repository, create a feature branch, and submit a pull request.



\---



\## 📄 License



This project is developed for educational and learning purposes.

