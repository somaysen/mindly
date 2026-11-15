<div align="center">

<img src="https://ik.imagekit.io/wcerfpt9sm/images/Group%2010.png" alt="Mindly" width="180" />

### Your Mind, Organized. Your Goals, Achieved.

**An AI-powered productivity workspace to capture thoughts, organize tasks, manage projects, and turn ideas into action.**

<br />

<img src="https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=next.js&logoColor=white" alt="Next.js" />
<img src="https://img.shields.io/badge/React-UI-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React" />
<img src="https://img.shields.io/badge/TypeScript-Type_Safe-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
<img src="https://img.shields.io/badge/Node.js-Backend-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js" />
<img src="https://img.shields.io/badge/MongoDB-Database-47A248?style=for-the-badge&logo=mongodb&logoColor=white" alt="MongoDB" />

<br /><br />

[Overview](#-overview) · [Features](#-features) · [Tech Stack](#-technology-stack) · [Architecture](#-architecture) · [Getting Started](#-getting-started)

</div>

---

## 🧠 Overview

Mindly is a modern productivity platform built to help people bring their work, plans, and ideas into one organized space.

From everyday tasks to long-term projects, Mindly provides tools to capture thoughts, turn ideas into actionable plans, organize resources, and stay on top of daily priorities. AI-powered idea processing helps bridge the gap between having an idea and knowing what to do next.

**The goal:** make personal productivity feel clear, connected, and manageable.

## ✨ Features

### 📊 Smart Dashboard
- A central overview of daily activity.
- Separate views for today's, upcoming, and completed tasks.
- Quick access to tasks, projects, and planning tools.

### ✅ Task Management
- Create, edit, and delete tasks.
- Add descriptions, priorities, due dates, and times.
- Track task status and completion.
- Pin important tasks.
- Schedule task reminders.

### 📅 Interactive Calendar
- Browse dates with an interactive calendar.
- View tasks for a selected day.
- Plan and manage date-based activities.

### 📁 Project Management
- Create and organize projects.
- Keep project-related files together.
- Create and edit project documents.
- Access project resources from a central workspace.

### 💡 AI-Powered Thought Management
- Capture ideas and thoughts in one place.
- Classify input as a task or an idea using AI.
- Turn ideas into structured plans.
- Save, edit, and manage thoughts.
- Move from unstructured thinking to actionable next steps.

### 🎨 Collaborative Thought Spaces
- Work on an interactive canvas.
- Arrange ideas visually.
- Share spaces with other users.
- Support role-based access for collaborators.
- Build a shared space for brainstorming and planning.

### 🔔 Smart Notifications
- Task reminders based on scheduled time.
- User-configurable notification preferences.
- Notification history and read status.
- User-specific notification settings.

### 🔐 Authentication & Account Security
- Email and password authentication.
- Google sign-in integration.
- Email verification.
- JWT-based authentication.
- HTTP-only cookie-based sessions.
- Redis-backed token and session-related operations.

---

## 🛠️ Technology Stack

### Frontend

| Technology | Purpose |
|---|---|
| Next.js | React application framework |
| React | User interface |
| TypeScript | Type safety |
| Tailwind CSS | Styling |
| Redux Toolkit | Client-side state management |
| TanStack Query | Server-state and API data management |
| Axios | HTTP requests |
| Framer Motion | Animations |
| Lucide React | Icons |
| BlockNote | Rich text editing |
| tldraw | Interactive canvas |
| React Day Picker | Calendar interface |

### Backend

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | API framework |
| MongoDB | Database |
| Mongoose | MongoDB object modeling |
| Redis | Caching and token-related operations |
| JWT | Authentication |
| Winston | Application logging |
| Cloudinary | File storage |
| AI services | Thought and idea processing |

---

## 🏗️ Architecture

Mindly separates the frontend application from the backend API and supporting services.

```mermaid
flowchart TD
    U[User] --> FE[Next.js Frontend]
    FE --> API[Axios API Client]
    API --> BE[Express.js Backend]

    BE --> AUTH[Authentication & Middleware]
    BE --> CTRL[Controllers]
    CTRL --> SVC[Services]

    SVC --> DB[(MongoDB)]
    SVC --> REDIS[(Redis)]
    SVC --> AI[AI Services]
    SVC --> CLOUD[Cloudinary]

    BE --> NOTIFY[Notification System]
    BE --> CANVAS[Collaborative Canvas]
```

### Request Flow

1. The user interacts with the Next.js frontend.
2. The frontend sends requests to the backend API.
3. Middleware handles authentication and request-level checks.
4. Controllers coordinate incoming requests.
5. Services handle application business logic.
6. Data and files are handled by the relevant storage services.
7. The backend returns results to the frontend.

---

## 📂 Project Structure

The following is an illustrative structure. Adjust it to match the actual repository layout.

```text
Mindly/
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── app/
│   │   ├── components/
│   │   ├── features/
│   │   ├── hooks/
│   │   ├── lib/
│   │   ├── services/
│   │   ├── store/
│   │   └── types/
│   ├── package.json
│   └── .env.local
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── utils/
│   │   └── server.js
│   ├── package.json
│   └── .env
│
├── assets/
│   ├── mindly-icon.png
│   └── mindly-logo.png
│
└── README.md
```

---

## ⚡ Getting Started

### Prerequisites

Install the following before running the project:

- Node.js
- npm
- MongoDB
- Redis
- Git

### 1. Clone the repository

```bash
git clone https://github.com/somaysen/mindly.git
cd mindly
```

Replace the repository URL if your GitHub repository uses a different name.

### 2. Set up the frontend

```bash
cd frontend
npm install
```

Create a `.env.local` file and configure the backend API URL:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

### 3. Set up the backend

Open another terminal:

```bash
cd backend
npm install
```

Create a `.env` file with the values required by your backend configuration. Example:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
REDIS_URL=your_redis_connection_url
CLIENT_URL=http://localhost:3000
AI_API_KEY=your_ai_api_key
```

Start the backend using the development script configured in `package.json`:

```bash
npm run dev
```

The example assumes the backend runs on port `5000`. Use your actual configured port and environment variable names.

> **Security:** Never commit `.env`, `.env.local`, API keys, database credentials, or other secrets to GitHub.

---

## 🗺️ Roadmap

Potential areas for continued development:

- [ ] Advanced productivity analytics.
- [ ] More intelligent scheduling recommendations.
- [ ] Expanded AI assistant capabilities.
- [ ] Deeper calendar integrations.
- [ ] Further improvements to real-time collaboration.
- [ ] Cross-platform mobile experience.
- [ ] Workflow automation.

---

## 🤝 Contributing

Suggestions, feedback, and contributions are welcome.

1. Fork the repository.
2. Create a feature branch: `git checkout -b feature/your-feature`.
3. Commit your changes: `git commit -m "Add your feature"`.
4. Push the branch: `git push origin feature/your-feature`.
5. Open a Pull Request.

Please keep changes focused and include relevant details when submitting a Pull Request.

---

## 👨‍💻 Maintainer

**Somay Sen**

- GitHub: [@somaysen](https://github.com/somaysen)
- LinkedIn: [Somay Sen](https://www.linkedin.com/in/somay-sen/)

---

## 📄 License

No open-source license has been specified yet. Add a `LICENSE` file before granting reuse or distribution permissions.

---

<div align="center">

<!-- <img src="https://ik.imagekit.io/wcerfpt9sm/images/Group%2010.png" alt="Mindly icon" width="48" /> -->

<img src="https://ik.imagekit.io/wcerfpt9sm/images/Frame%2076.png" alt="Mindly" width="48" />

### Capture Your Thoughts. Organize Your Life. Achieve More.

**Built with ❤️ by Somay Sen**

</div>
