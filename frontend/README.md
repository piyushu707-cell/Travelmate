
# 🌍 TravelMate – Smart Travel Planning and Destination Exploration System

**TravelMate** is a full-stack MERN web application designed to make travel planning easier, smarter, and more organized. It allows users to explore destinations, create personalized travel plans, manage their trips, and receive AI-powered travel recommendations through an integrated Google Gemini API.

The platform brings essential travel-planning features together in one place, helping users plan journeys according to their budget, preferences, travel dates, and transportation choices.

> **Note:** TravelMate is a travel planning and destination exploration platform. It does not provide flight, train, bus, or hotel booking services, ticket reservations, or online payment facilities.

---

## 📌 Table of Contents

1. [Project Overview](#-project-overview)
2. [Problem Statement](#-problem-statement)
3. [Project Objectives](#-project-objectives)
4. [Key Features](#-key-features)
5. [Technology Stack](#-technology-stack)
6. [System Architecture](#-system-architecture)
7. [Project Structure](#-project-structure)
8. [Installation and Setup](#-installation-and-setup)
9. [Environment Variables](#-environment-variables)
10. [Running the Project](#-running-the-project)
11. [Application Modules](#-application-modules)
12. [Database Design](#-database-design)
13. [API Overview](#-api-overview)
14. [Security Features](#-security-features)
15. [Testing](#-testing)
16. [Future Enhancements](#-future-enhancements)
17. [Advantages](#-advantages)
18. [Limitations](#-limitations)
19. [Learning Outcomes](#-learning-outcomes)
20. [Author](#-author)
21. [License](#-license)

---

## 📖 Project Overview

TravelMate is developed using the MERN Stack, which consists of MongoDB, Express.js, React.js, and Node.js.

The main purpose of this project is to provide users with a convenient platform for discovering travel destinations and organizing their journeys. Users can enter their travel details, select their preferences, define their estimated budget, and create personalized trip plans.

The application also includes an AI-powered Travel Assistant that uses the Google Gemini API to provide travel suggestions, itinerary ideas, estimated budget guidance, packing recommendations, and answers to travel-related questions.

TravelMate aims to simplify travel planning by combining destination exploration, trip management, and AI assistance in a single web application.

---

## ❗ Problem Statement

Planning a trip often requires users to visit multiple websites and applications to explore destinations, estimate expenses, organize itineraries, and collect travel information.

Managing all this information separately can be time-consuming and confusing.

TravelMate addresses this problem by providing a centralized platform where users can explore destinations, organize their travel plans, manage saved trips, and receive AI-powered recommendations.

---

## 🎯 Project Objectives

The main objectives of TravelMate are:

- To develop a user-friendly travel planning web application.
- To provide destination exploration facilities.
- To allow users to create and manage personalized trips.
- To help users plan journeys according to their budgets.
- To provide AI-powered travel recommendations.
- To implement secure user authentication.
- To verify user email addresses through OTP-based registration.
- To store and manage trip information using MongoDB.
- To develop a responsive and interactive user interface.

---

## ✨ Key Features

### 1. User Registration and Authentication

- User registration with personal details.
- Email OTP verification during registration.
- Login using registered credentials.
- Password hashing for secure password storage.
- JWT-based authentication.
- Protected pages for authenticated users.

### 2. Dashboard

- Personalized user dashboard.
- Quick access to travel planning features.
- Overview of available application modules.
- Easy navigation between different sections.

### 3. Destination Exploration

- Explore travel destinations.
- Discover interesting places.
- View destination-related information.
- Find travel suggestions based on interests.

### 4. Smart Trip Planning

Users can create personalized travel plans by providing:

- Starting location.
- Destination.
- Travel start date.
- Travel end date.
- Number of travellers.
- Estimated budget.
- Travel preferences.
- Transportation choice, such as car, bike, or bus.

The application helps users organize their journey based on the provided information.

### 5. AI Travel Assistant

TravelMate integrates the Google Gemini API to provide AI-powered travel assistance.

The AI assistant can help with:

- Travel destination recommendations.
- Personalized itinerary suggestions.
- Estimated travel budget guidance.
- Travel tips and suggestions.
- Packing recommendations.
- Travel-related questions.

### 6. My Trips

Users can manage their planned journeys through the My Trips section.

Features include:

- View saved trips.
- View trip details.
- Update existing trip information.
- Delete trips.
- Manage planned journeys.

### 7. User Profile

- View personal account information.
- Manage user details.
- Update profile information where supported.

---

## 🛠 Technology Stack

TravelMate uses the following technologies:

| Technology | Purpose |
|---|---|
| React.js | Building the frontend user interface |
| Node.js | Backend JavaScript runtime |
| Express.js | Creating backend APIs |
| MongoDB | Storing application data |
| Mongoose | MongoDB object modelling |
| Tailwind CSS | Styling and responsive design |
| JavaScript | Application development |
| JWT | User authentication |
| bcryptjs | Password hashing |
| Nodemailer | Sending email verification OTPs |
| Google Gemini API | AI-powered travel assistance |
| Axios | Frontend API communication |
| React Router | Frontend navigation |
| Postman | API testing |
| Visual Studio Code | Development environment |
| Git and GitHub | Version control and source code management |

---

## 🏗 System Architecture

TravelMate follows a three-layer MERN architecture.

```text
                  USER
                    |
                    v
          REACT.JS FRONTEND
                    |
                    |
             AXIOS API CALLS
                    |
                    v
          NODE.JS + EXPRESS.JS
                    |
          +---------+---------+
          |         |         |
          v         v         v
     AUTHENTICATION TRIP     AI
       MODULE     MODULE  ASSISTANT
          |         |         |
          +---------+---------+
                    |
          +---------+---------+
          |                   |
          v                   v
       MONGODB            GEMINI API
       DATABASE
```

### Architecture Explanation

**Frontend:** React.js provides the user interface and allows users to interact with the application.

**Backend:** Node.js and Express.js handle API requests, authentication, trip management, and communication with external services.

**Database:** MongoDB stores user information and planned trip details.

**AI Integration:** Google Gemini API generates travel-related suggestions and recommendations.

---

## 📂 Project Structure

The project is organized into separate frontend and backend directories.

```text
Travelmate/
│
├── backend/
│   │
│   ├── config/
│   │
│   ├── controllers/
│   │
│   ├── middleware/
│   │
│   ├── models/
│   │
│   ├── routes/
│   │
│   ├── utils/
│   │
│   ├── .env
│   ├── .gitignore
│   ├── package.json
│   └── server.js
│
├── frontend/
│   │
│   ├── public/
│   │
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   ├── .env
│   ├── package.json
│   └── index.html
│
└── README.md
```

*Note: This is a representative project structure. Actual folders and filenames may differ depending on the current implementation.*

---

## ⚙ Installation and Setup

Follow these steps to run TravelMate on your local machine.

### Prerequisites

Install the following software:

- Node.js and npm
- MongoDB Atlas account or local MongoDB installation
- Visual Studio Code
- Git
- Postman (optional, for API testing)

### Step 1: Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Navigate to the project directory:

```bash
cd Travelmate
```

### Step 2: Backend Setup

Navigate to the backend folder:

```bash
cd backend
```

Install backend dependencies:

```bash
npm install
```

Create a `.env` file inside the backend folder.

Add the required environment variables as explained below.

### Step 3: Frontend Setup

Open another terminal and navigate to the frontend folder:

```bash
cd Travelmate/frontend
```

Install frontend dependencies:

```bash
npm install
```

Create a frontend `.env` file if your frontend configuration uses environment variables.

For a Vite-based frontend, the API URL can be configured as:

```env
VITE_API_URL=http://localhost:5000/api
```

Use the variable name expected by your actual frontend code.

---

## 🔐 Environment Variables

### Backend `.env`

Create the following file:

```env
PORT=5000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_secure_jwt_secret

GEMINI_API_KEY=your_google_gemini_api_key

EMAIL_USER=your_email_address
EMAIL_PASS=your_email_app_password
```

### Environment Variable Description

| Variable | Description |
|---|---|
| PORT | Backend server port |
| MONGO_URI | MongoDB connection string |
| JWT_SECRET | Secret key used for JWT authentication |
| GEMINI_API_KEY | Google Gemini API key |
| EMAIL_USER | Email address used for sending OTPs |
| EMAIL_PASS | Email app password or configured email credential |

**Important:**

- Replace the placeholder values with your actual credentials.
- Never upload your `.env` file to GitHub.
- Never share your API keys or database passwords publicly.
- The environment variable names must match the names used in your backend code.

---

## ▶ Running the Project

TravelMate requires both frontend and backend servers to run.

### Start Backend

Open a terminal:

```bash
cd backend
npm run dev
```

If your project does not have a `dev` script, check `backend/package.json` or use the available start script.

Expected output:

```text
TravelMate server running on port 5000
MongoDB Connected Successfully!
```

### Start Frontend

Open another terminal:

```bash
cd frontend
npm run dev
```

Open the local URL displayed in the terminal, commonly:

```text
http://localhost:5173
```

The frontend port may differ depending on your configuration.

---

## 🧩 Application Modules

### Authentication Module

This module manages registration, email verification, and login. It uses password hashing and JWT authentication to help protect user accounts.

### Destination Exploration Module

This module allows users to explore destinations and discover travel-related information.

### Trip Management Module

This module manages users' planned journeys. It allows users to create, view, update, and delete their saved trips.

### AI Travel Assistant Module

This module connects the application with Google Gemini API to generate travel suggestions and answer travel-related questions.

### User Profile Module

This module provides access to user account information and supported profile-management functionality.

---

## 🗄 Database Design

TravelMate uses MongoDB as its database and Mongoose for defining schemas and interacting with stored documents.

### 1. User Collection

The User collection stores account-related information.

Typical information may include:

- User name.
- Email address.
- Mobile number.
- Password hash.
- Email verification status.

The exact fields depend on the implemented User model.

### 2. Trip Collection

The Trip collection stores users' planned journeys.

The trip information may include:

- User reference.
- Starting location.
- Ending location.
- Destinations.
- Travel dates.
- Number of travellers.
- Budget.
- Travel preferences.
- Transportation choice.
- Itinerary.
- Trip status.

### Database Relationship

One user can create multiple trips, while each trip belongs to one user.

```text
       USER
        |
        | 1
        |
        | 
        | M
        |
       TRIP
```

**Relationship:** One-to-Many (1:M)

---

## 🔌 API Overview

The backend provides REST APIs for communication between the frontend and server.

The API base URL is:

```text
http://localhost:5000/api
```

The application includes API functionality for the following modules:

| Module | Purpose |
|---|---|
| Authentication | Registration, OTP verification, and login |
| Trips | Creating and managing planned journeys |
| AI Assistant | Generating AI-powered travel responses |
| User Profile | Managing supported user information |
| Destinations | Accessing destination-related functionality |

*Note: Refer to the actual files inside the `backend/routes` directory for exact endpoint URLs, HTTP methods, and request formats.*

---

## 🔒 Security Features

TravelMate uses several security-related mechanisms:

- JWT-based authentication.
- Password hashing using bcryptjs.
- Email OTP verification during registration.
- Protected routes for authenticated users.
- Environment variables for sensitive credentials.
- Backend validation of incoming requests.

---

## 🧪 Testing

Testing is important to ensure that the application works correctly.

The following areas can be tested:

| Test Case | Expected Result |
|---|---|
| Register with valid information | User registration should proceed |
| Register with an invalid email OTP | Verification should fail |
| Login with valid credentials | User should be authenticated |
| Login with an incorrect password | Login should fail |
| Access a protected page without authentication | Access should be restricted |
| Create a trip with valid details | Trip should be saved |
| View saved trips | User's trips should be displayed |
| Update an existing trip | Trip information should be updated |
| Delete a trip | Selected trip should be removed |
| Send a question to the AI assistant | AI response should be displayed |

---

## 🚀 Future Enhancements

TravelMate can be improved with additional features in the future:

- Interactive maps and route visualization.
- Weather information integration.
- More advanced AI travel recommendations.
- Real-time destination information.
- Improved budget estimation.
- Travel expense tracking.
- More detailed destination guides.
- Enhanced mobile responsiveness.

These are proposed enhancements and should not be considered implemented unless they are added to the application.

---

## 🌟 Advantages

- Easy-to-use travel planning interface.
- Centralized trip management.
- Personalized travel planning.
- AI-powered travel assistance.
- Budget-based journey organization.
- Secure user authentication.
- Modern MERN Stack architecture.
- Organized storage of user and trip information.

---

## ⚠️ Limitations

- The application does not provide ticket booking.
- It does not provide hotel reservations.
- It does not process online payments.
- AI responses depend on the availability and output of the Gemini API.
- Travel estimates and suggestions may not always reflect real-time prices or conditions.
- Available functionality depends on the implemented application modules.

---

## 📚 Learning Outcomes

Developing TravelMate provides practical experience in:

- Full-stack web development using the MERN Stack.
- Building responsive interfaces with React.js.
- Developing REST APIs using Node.js and Express.js.
- Database management using MongoDB and Mongoose.
- Implementing JWT authentication.
- Password hashing and email OTP verification.
- Integrating third-party AI APIs.
- Connecting frontend and backend applications.
- Testing APIs using Postman.
- Managing project code using Git and GitHub.

---

## 👨‍💻 Author

**Piyush Upadhyay**

MCA Student  
KIET Group of Institutions

### Connect With Me

- **LinkedIn:** https://linkedin.com/in/piyush-upadhyay-b04b783b3/
- **GitHub:** https://github.com/piyushu707-cell

---

## 📄 License

This project was developed for academic and educational purposes.

You may modify and extend the project according to your requirements. Add an appropriate open-source license if you intend to distribute it publicly.

---

## ❤️ Acknowledgement

TravelMate was developed as an academic full-stack web development project to demonstrate practical implementation of the MERN Stack, database management, secure authentication, API integration, and AI-powered travel assistance.

**Thank you for exploring TravelMate! 🌍**# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.
