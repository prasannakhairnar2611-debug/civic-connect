# 🏛️ CivicConnect — Smart Public Complaint Management System

> A web-based platform where citizens can register complaints about public issues (roads, water, electricity, etc.) and track their status. Built with **HTML, CSS, JavaScript** (frontend) and **Node.js + Express** (backend).

---

## 📋 Table of Contents

1. [What is CivicConnect?](#-what-is-civicconnect)
2. [Features](#-features)
3. [Tech Stack](#-tech-stack)
4. [Project Structure](#-project-structure)
5. [How the Backend Works](#-how-the-backend-works)
6. [Data Flow Diagram](#-data-flow-diagram)
7. [API Endpoints](#-api-endpoints)
8. [Page-by-Page Breakdown](#-page-by-page-breakdown)
9. [How to Run the Project](#-how-to-run-the-project)
10. [How Data is Stored](#-how-data-is-stored)
11. [Future Improvements](#-future-improvements)

---

## 🎯 What is CivicConnect?

CivicConnect is a **Smart Public Complaint Management System** that allows citizens to:

- **Register** an account
- **Login** to the portal
- **Submit complaints** about public issues (roads, water supply, electricity, garbage, etc.)
- **Track complaints** through a dashboard
- **Contact** the support team

It's designed for hackathons and academic purposes, using a simple and beginner-friendly tech stack.

---

## ✨ Features

| # | Feature | Description |
|---|---------|-------------|
| 1 | **User Registration** | Create an account with name, email, password, address, and gender |
| 2 | **User Login** | Login with email and password (User/Admin toggle available) |
| 3 | **Submit Complaint** | Report public issues with category, location, description, and priority |
| 4 | **Complaint Dashboard** | View all submitted complaints in a table with status and priority |
| 5 | **Contact Form** | Send a message to the CivicConnect support team |
| 6 | **About Page** | Learn about the platform and its mission |
| 7 | **Auto-fill Forms** | After login, your name and email are auto-filled in the complaint form |
| 8 | **Complaint ID** | Each complaint gets a unique ID (e.g., CVC-1001) for tracking |
| 9 | **Stats Dashboard** | Dashboard shows total complaints, pending count, and high-priority count |
| 10 | **Responsive Design** | Works on desktop, tablet, and mobile screens |
| 11 | **3D Background** | Register page has an animated 3D wireframe cube using Three.js |
| 12 | **Glassmorphism UI** | Modern frosted-glass design with glowing cyan accents |

---

## 🛠️ Tech Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Frontend** | HTML5, CSS3, JavaScript | User interface and interactions |
| **Backend** | Node.js + Express.js | Server and API endpoints |
| **Storage** | JSON files | Simple file-based data storage (no database needed) |
| **Styling** | Custom CSS + Poppins Font | Glassmorphism design with dark theme |
| **3D Effects** | Three.js | Animated 3D background on register page |

---

## 📁 Project Structure

```
hackthon/
│
├── server.js              ← 🟢 Main backend server (Express.js)
├── package.json           ← 📦 Node.js project configuration
│
├── data/                  ← 💾 JSON file storage (acts like a database)
│   ├── users.json         ← Registered users
│   ├── complaints.json    ← Submitted complaints
│   └── contacts.json      ← Contact messages
│
└── public/                ← 🌐 All frontend files (served by Express)
    │
    ├── index.html         ← Entry point (redirects to home page)
    │
    ├── home/
    │   ├── home.html      ← Landing page with hero section
    │   ├── home.css       ← Styles for home page
    │   ├── home.js        ← (Reserved for future use)
    │   └── images/        ← Home page images
    │
    ├── about/
    │   └── about.html     ← About CivicConnect page
    │
    ├── register/
    │   └── register.html  ← User registration form
    │
    ├── login/
    │   └── login.html     ← User login page
    │
    ├── complaint/
    │   └── complaint.html ← Submit complaint form
    │
    ├── contact/
    │   └── contact.html   ← Contact support form
    │
    └── dashboard/
        └── dashboard.html ← View all complaints (table + stats)
```

---

## ⚙️ How the Backend Works

The backend is a **Node.js server** using the **Express.js** framework. Here's how it works step by step:

### Step 1: Server Starts
When you run `npm start`, the `server.js` file starts an Express server on **port 3000**.

### Step 2: Serving Frontend Files
Express uses `express.static("public")` to serve all HTML, CSS, and JS files from the `public/` folder. This means when you open `http://localhost:3000`, it loads `public/index.html` automatically.

### Step 3: Handling API Requests
When a user fills a form (e.g., registration), the frontend JavaScript sends the data to the backend using `fetch()`. The backend:

1. **Receives** the data
2. **Validates** it (checks if required fields are filled)
3. **Reads** the existing JSON file
4. **Adds** the new data
5. **Saves** the updated JSON file
6. **Responds** with success or error

### Architecture Diagram

```mermaid
graph TB
    subgraph Frontend["🌐 Frontend (Browser)"]
        A["Home Page"]
        B["Register Page"]
        C["Login Page"]
        D["Complaint Page"]
        E["Contact Page"]
        F["Dashboard Page"]
    end

    subgraph Backend["🟢 Backend (Node.js + Express)"]
        G["server.js"]
        H["POST /api/register"]
        I["POST /api/login"]
        J["POST /api/complaints"]
        K["GET /api/complaints"]
        L["POST /api/contact"]
    end

    subgraph Storage["💾 JSON File Storage"]
        M["users.json"]
        N["complaints.json"]
        O["contacts.json"]
    end

    B -->|"fetch()"| H
    C -->|"fetch()"| I
    D -->|"fetch()"| J
    F -->|"fetch()"| K
    E -->|"fetch()"| L

    H -->|"Read/Write"| M
    I -->|"Read"| M
    J -->|"Read/Write"| N
    K -->|"Read"| N
    L -->|"Read/Write"| O
```

---

## 🔄 Data Flow Diagram

Here's how data flows when a user **registers → logs in → submits a complaint → views dashboard**:

```mermaid
sequenceDiagram
    participant User as 👤 User (Browser)
    participant Server as 🟢 Express Server
    participant Files as 💾 JSON Files

    Note over User,Files: Step 1 — Registration
    User->>Server: POST /api/register (name, email, password)
    Server->>Files: Read users.json
    Server->>Files: Add new user → Save users.json
    Server-->>User: ✅ "Registration successful!"
    User->>User: Redirect to Login Page

    Note over User,Files: Step 2 — Login
    User->>Server: POST /api/login (email, password)
    Server->>Files: Read users.json
    Server->>Server: Check email + password match
    Server-->>User: ✅ "Login successful!" + user data
    User->>User: Save user info in localStorage

    Note over User,Files: Step 3 — Submit Complaint
    User->>User: Auto-fill name & email from localStorage
    User->>Server: POST /api/complaints (details)
    Server->>Files: Read complaints.json
    Server->>Server: Generate ID (CVC-1001)
    Server->>Files: Add complaint → Save complaints.json
    Server-->>User: ✅ "Complaint submitted! ID: CVC-1001"

    Note over User,Files: Step 4 — View Dashboard
    User->>Server: GET /api/complaints
    Server->>Files: Read complaints.json
    Server-->>User: Return all complaints as JSON
    User->>User: Display in table with stats
```

---

## 📡 API Endpoints

### 1. Register a User

| | Details |
|---|---|
| **URL** | `POST /api/register` |
| **What it does** | Creates a new user account |
| **Input** | `firstName`, `lastName`, `email`, `password`, `gender` (required) + `middleName`, `address` (optional) |
| **Success** | `{ success: true, message: "Registration successful!" }` |
| **Error** | `{ success: false, message: "Email already registered" }` |

### 2. Login

| | Details |
|---|---|
| **URL** | `POST /api/login` |
| **What it does** | Checks email + password and returns user info |
| **Input** | `email`, `password` |
| **Success** | `{ success: true, user: { id, name, email } }` |
| **Error** | `{ success: false, message: "Invalid email or password" }` |

### 3. Submit a Complaint

| | Details |
|---|---|
| **URL** | `POST /api/complaints` |
| **What it does** | Saves a new complaint and returns a tracking ID |
| **Input** | `name`, `email`, `phone`, `category`, `location`, `description`, `priority` |
| **Success** | `{ success: true, complaintId: "CVC-1001" }` |

### 4. Get All Complaints

| | Details |
|---|---|
| **URL** | `GET /api/complaints` |
| **What it does** | Returns all submitted complaints |
| **Output** | `{ success: true, count: 5, complaints: [...] }` |

### 5. Contact Message

| | Details |
|---|---|
| **URL** | `POST /api/contact` |
| **What it does** | Saves a contact/support message |
| **Input** | `name`, `email`, `subject`, `message` (required) + `phone`, `complaintId` (optional) |
| **Success** | `{ success: true, message: "Message sent successfully!" }` |

---

## 📄 Page-by-Page Breakdown

### 🏠 Home Page (`home.html`)
- Landing page with hero section
- "Get Started" button → goes to Login
- "Learn More" button → goes to About
- Navigation bar with links to all pages

### ℹ️ About Page (`about.html`)
- Information about CivicConnect
- Mission, vision, and team details

### 📝 Register Page (`register.html`)
- Form with: First Name, Middle Name, Last Name, Email, Password, Address, Gender
- On submit → sends data to `/api/register`
- On success → redirects to Login page after 2 seconds
- Has animated 3D wireframe cube background (Three.js)

### 🔐 Login Page (`login.html`)
- User/Admin toggle switch
- Email and password fields with show/hide password button
- On submit → sends data to `/api/login`
- On success → saves user info to `localStorage` and redirects to Complaint page

### 📋 Complaint Page (`complaint.html`)
- Form with: Name, Email, Phone, Category, Location, Description, Priority
- Auto-fills Name and Email if logged in (from `localStorage`)
- On submit → sends data to `/api/complaints`
- Shows complaint tracking ID (e.g., CVC-1001)

### 📊 Dashboard Page (`dashboard.html`)
- Stats cards: Total Complaints, Pending, High Priority
- Table showing all complaints with: ID, Name, Category, Location, Priority, Status, Date
- Fetches data from `GET /api/complaints`

### 📞 Contact Page (`contact.html`)
- Form with: Name, Email, Phone, Complaint ID (optional), Subject, Message
- On submit → sends data to `/api/contact`

---

## 🚀 How to Run the Project

### Prerequisites

You need **Node.js** installed on your computer. Download it from [nodejs.org](https://nodejs.org/).

### Steps

```bash
# Step 1: Open terminal and go to the project folder
cd hackthon

# Step 2: Install dependencies (Express.js and CORS)
npm install

# Step 3: Start the server
npm start
```

You will see:

```
╔══════════════════════════════════════╗
║      CivicConnect Server Running     ║
║                                      ║
║   🌐  http://localhost:3000          ║
║                                      ║
╚══════════════════════════════════════╝
```

### Step 4: Open in Browser

Go to **http://localhost:3000** — the home page will load automatically!

### User Flow

```
Open http://localhost:3000
        ↓
    Home Page
        ↓
  Click "Get Started"
        ↓
    Register Page → Create Account
        ↓
    Login Page → Login with Email & Password
        ↓
    Complaint Page → Submit a Complaint
        ↓
    Dashboard → View All Complaints
```

---

## 💾 How Data is Stored

Instead of a database, this project uses **JSON files** to store data. This keeps it simple and beginner-friendly.

### `data/users.json` — Stores registered users

```json
[
  {
    "id": 1,
    "firstName": "Raj",
    "lastName": "Kumar",
    "email": "raj@example.com",
    "password": "mypassword",
    "gender": "Male",
    "createdAt": "2026-02-20T17:00:00.000Z"
  }
]
```

### `data/complaints.json` — Stores complaints

```json
[
  {
    "id": "CVC-1001",
    "name": "Raj Kumar",
    "email": "raj@example.com",
    "phone": "9876543210",
    "category": "Road Issue",
    "location": "MG Road, City",
    "description": "Huge pothole causing accidents",
    "priority": "High",
    "status": "Pending",
    "createdAt": "2026-02-20T17:03:28.905Z"
  }
]
```

### `data/contacts.json` — Stores contact messages

```json
[
  {
    "id": 1,
    "name": "Raj Kumar",
    "email": "raj@example.com",
    "subject": "Complaint inquiry",
    "message": "When will my complaint be resolved?",
    "createdAt": "2026-02-20T17:05:00.000Z"
  }
]
```

---

## 🔮 Future Improvements

These features can be added to make the project more advanced:

| # | Improvement | Description |
|---|-------------|-------------|
| 1 | **Database** | Replace JSON files with MongoDB or MySQL for production use |
| 2 | **Password Hashing** | Use bcrypt to securely hash passwords |
| 3 | **JWT Authentication** | Use JSON Web Tokens for secure session management |
| 4 | **Admin Panel** | Admin can update complaint status (Pending → In Progress → Resolved) |
| 5 | **Image Upload** | Allow users to attach photos as evidence |
| 6 | **Email Notifications** | Send email when complaint status changes |
| 7 | **Search & Filter** | Filter complaints by category, priority, or status |
| 8 | **Deployment** | Deploy to Render, Vercel, or Railway for public access |

---

## 👥 Team

- **Project Name:** CivicConnect
- **Type:** Hackathon Project
- **Year:** 2026

---

> **Made with ❤️ for building smarter cities**
