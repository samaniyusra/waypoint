# 🗺️ WayPoint — AI-Powered GIS Exploration & Social Travel Platform

[![React](https://img.shields.io/badge/Frontend-React_19_%2B_Vite-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![Node.js](https://img.shields.io/badge/Backend-Node.js_%2B_Express-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![MongoDB](https://img.shields.io/badge/Database-MongoDB-47A248?logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Leaflet](https://img.shields.io/badge/Maps-Leaflet_%2B_Geoapify-199900?logo=leaflet&logoColor=white)](https://leafletjs.com/)
[![Gemini](https://img.shields.io/badge/AI-Google_Gemini-8E75C2?logo=google&logoColor=white)](https://deepmind.google/technologies/gemini/)
[![Cloudinary](https://img.shields.io/badge/Media-Cloudinary-3448C5?logo=cloudinary&logoColor=white)](https://cloudinary.com/)
[![License](https://img.shields.io/badge/License-ISC-blue.svg)](LICENSE)

> **WayPoint** is a full-stack, location-based social platform that bridges geospatial navigation, community-driven place discovery, and artificial intelligence. Discover nearby spots, plot routes with simulated navigation, share photo/video experiences, and chat with an AI travel guide in real-time.

---

## 🔗 Live Deployments

- **Web Application (Frontend)**: [https://way-point-blush.vercel.app](https://way-point-blush.vercel.app)
- **API Server (Backend)**: [https://waypoint-1brn.onrender.com](https://waypoint-1brn.onrender.com)

---

## 🌟 Key Features

### 📍 Interactive GIS & Geolocation
- **Dynamic Map Canvas**: Integrated with Leaflet and Geoapify for smooth pan, zoom, and interactive landmark inspection.
- **Nearby Places Search**: Automatically identifies nearby restaurants, cafés, supermarkets, cultural sites, and transit hubs within a customizable radius.
- **Turn-by-Turn Routing & Navigation**: Computes route coordinates and supports simulated waypoint movement along calculated paths.
- **Geocoding & Reverse Geocoding**: Converts natural language addresses into precise coordinates and vice versa.

### 📸 Social Discovery & Media Feed
- **Media-Rich Posts**: Share travels with multi-image galleries and video uploads handled seamlessly via Cloudinary CDN.
- **Location-Tagged Stories**: Every post is linked to spatial coordinates for contextual map visualization.
- **Community Engagement**: Real-time post liking, threaded comments, and user profiles.

### 🤖 Intelligent AI Travel Guide
- **Google Gemini Integration**: Context-aware assistant providing historical context, local delicacies, best visiting hours, and custom itineraries.
- **Conversation Memory**: Preserves chat sessions and history per user with automatic title generation.
- **Markdown & Formatted Responses**: Renders clean, readable travel advice with rich formatting.

### ⚡ Performance & Developer Experience
- **Modular Custom Hooks**: Encapsulated state management (`useNearbyPlaces`, `useLiveLocation`, `useRoute`, `useSimulatedMovement`).
- **Secure Authentication**: JWT-based session management with encrypted bcrypt passwords.
- **Modern Styling**: Tailwind CSS 4, Framer Motion transitions, and Lucide icon system.

---

## 🏗️ System Architecture

```mermaid
graph TD
    subgraph Client ["Client (React 19 + Vite)"]
        UI[Tailwind UI & Framer Motion]
        Map[Leaflet GIS Canvas]
        Hooks[Custom Hooks: useRoute / useNearbyPlaces]
        AuthC[Auth & Chat Context]
    end

    subgraph Backend ["Server (Node.js + Express)"]
        API[Express REST API]
        AuthMW[JWT Auth Middleware]
        Controllers[Controllers: User, Post, Map, Chat]
        Services[Services: Geoapify, Routing, Cloudinary]
    end

    subgraph External ["External Services"]
        Mongo[(MongoDB Atlas)]
        Geo[Geoapify Places & Geocode API]
        Cloud[Cloudinary CDN]
        Gemini[Google Gemini 2.5 Flash]
    end

    UI --> AuthC
    Map --> Hooks
    Hooks --> API
    AuthC --> API

    API --> AuthMW
    AuthMW --> Controllers
    Controllers --> Services
    Controllers --> Mongo

    Services --> Geo
    Services --> Cloud
    Services --> Gemini
```

---

## 🛠️ Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 19, Vite, Tailwind CSS 4, Framer Motion, Lucide Icons, React Hot Toast |
| **Mapping & GIS** | Leaflet, React-Leaflet, Geoapify API, Mapillary API |
| **Backend** | Node.js (ES Modules), Express 5, Mongoose 8 |
| **Database** | MongoDB Atlas |
| **Authentication** | JSON Web Tokens (JWT), Bcrypt password hashing |
| **Media & Storage** | Cloudinary API, Multer (Memory Storage) |
| **AI Integration** | Google Gemini Generative Language API |
| **Deployment** | Vercel (Frontend), Render (Backend) |

---

## 📡 API Reference

### 🔐 Authentication (`/api/users`)
| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :---: |
| `POST` | `/api/users/signup` | Register a new user | No |
| `POST` | `/api/users/signin` | Login existing user & obtain JWT | No |
| `GET` | `/api/users/check-auth`| Validate active token session | Yes |
| `PUT` | `/api/users/update-profile` | Update user name, password, or location | Yes |

### 📝 Posts & Exploration (`/api/posts`)
| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :---: |
| `POST` | `/api/posts/upload` | Create a new post with images/video | Yes |
| `GET` | `/api/posts/all` | Fetch all community posts | No |
| `GET` | `/api/posts/post/:postId` | Fetch a single post by ID | No |
| `PUT` | `/api/posts/:id` | Update post details or media | Yes |
| `DELETE`| `/api/posts/:postId` | Remove a post (author only) | Yes |
| `PUT` | `/api/posts/:id/like` | Toggle like status on a post | Yes |

### 🧭 Map & Places (`/api/map`)
| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :---: |
| `GET` | `/api/map/places` | Query nearby places via Geoapify | No |
| `GET` | `/api/map/geocode` | Geocode an address to lat/lon | No |
| `GET` | `/api/map/route` | Calculate route polyline between points | No |

### 💬 AI Chatbot (`/api/chat` & `/api/conversations`)
| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :---: |
| `POST` | `/api/chat` | Send prompt to Gemini AI travel companion | Yes |
| `GET` | `/api/conversations` | Retrieve user chat session history | Yes |

---

## 🚀 Getting Started

### Prerequisites
- **Node.js**: v18.0.0 or higher
- **npm** or **pnpm**
- **MongoDB Atlas** account
- API keys for:
  - [Geoapify](https://www.geoapify.com/)
  - [Cloudinary](https://cloudinary.com/)
  - [Google AI Studio (Gemini)](https://aistudio.google.com/)

---

### Installation & Setup

#### 1. Clone the Repository
```bash
git clone https://github.com/Samani-zubaida/WayPoint.git
cd WayPoint
```

#### 2. Backend Setup
```bash
cd backend
npm install
```

Create a `.env` file in the `backend/` directory (see [`backend/.env.example`](backend/.env.example)):
```env
PORT=5000
MONGO_URL=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
GEMINI_API_KEY=your_gemini_key
GEOAPIFY_API_KEY=your_geoapify_key
```

Start the backend development server:
```bash
npm run dev
```
The server will run on `http://localhost:5000`.

---

#### 3. Frontend Setup
In a new terminal window:
```bash
cd frontend
npm install
```

Create a `.env` file in the `frontend/` directory (see [`frontend/.env.example`](frontend/.env.example)):
```env
VITE_BACKEND_URL=http://localhost:5000
LOC_API_KEY=your_location_key
VITE_PEXELS_API_KEY=your_pexels_key
```

Start the frontend development server:
```bash
npm run dev
```
Visit `http://localhost:5173` in your browser.

---

## 📂 Project Structure

```text
WayPoint/
├── backend/
│   ├── controllers/        # Route controllers (auth, posts, map, AI chat)
│   ├── lib/                # Database & Cloudinary configurations
│   ├── middleware/         # Auth verification & Multer file uploads
│   ├── models/             # Mongoose schemas (User, UserPost, AiChat, Comment)
│   ├── routes/             # Express route declarations
│   ├── services/           # External API handlers (Geoapify, Gemini, routing)
│   ├── utils/              # Utility constants and helper functions
│   └── server.js           # Express app entrypoint & middleware configuration
├── frontend/
│   ├── src/
│   │   ├── api/            # Axios API wrappers
│   │   ├── component/      # UI components (Navbar, Map, Chatbot, Posts)
│   │   ├── Context/        # React Context providers (Auth, Post, Chat)
│   │   ├── hooks/          # Custom GIS & real-time hooks
│   │   ├── pages/          # Application views (Map, Explore, Chat, Profile)
│   │   └── services/       # Leaflet & mapping client utilities
│   ├── index.html          # HTML template
│   └── vite.config.js      # Vite configuration
├── README.md               # Repository documentation
└── package.json            # Root workspace config
```

---

## 🛡️ License
This project is licensed under the **ISC License**.
