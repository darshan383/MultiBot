# 🤖 MultiBot – Multiple Specialized AI Chatbots

MultiBot is a full-stack MERN application that allows users to create and interact with multiple AI-powered chatbots. Each chatbot has its own specific role and allowed topics, so it focuses on its assigned tasks.

Users can manage their chatbots, create separate conversations, and interact with AI through a chat interface.

## 🚀 Features

### 🔐 Authentication
- User registration and login.
- JWT-based authentication.
- Protected routes.
- Secure password hashing using bcrypt.
- HTTP-only authentication cookies.

### 🤖 Chatbot Management
- Create personalized AI chatbots.
- Assign a specific role to each chatbot.
- Define allowed topics for each chatbot.
- View and delete chatbots.
- Each chatbot follows its assigned instructions.

### 💬 Conversation Management
- Create new conversations.
- View conversation history.
- Switch between conversations.
- Rename conversations.
- Delete conversations.
- Store messages in MongoDB.

### 🧠 AI Integration
- Google Gemini API integration.
- Dynamic system prompts for individual chatbots.
- Chatbot-specific instructions and topic restrictions.
- AI-generated responses.

### 🎨 User Interface
- Responsive chatbot workspace.
- Sidebar for conversation management.
- Real-time-feeling chat experience.
- Markdown message rendering.
- Syntax-highlighted code blocks.

## 🛠️ Tech Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, Vite |
| Styling | Tailwind CSS |
| Routing | React Router DOM |
| API Requests | Axios |
| Backend | Node.js, Express.js |
| Database | MongoDB |
| ODM | Mongoose |
| Authentication | JWT, bcrypt |
| AI Integration | Google Gemini API |
| Markdown | React Markdown, remark-gfm |
| Code Highlighting | React Syntax Highlighter |

## 📂 Project Structure

```text
MultiBot/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   ├── services/
│   │   └── App.jsx
│   └── package.json
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── utils/
│   ├── app.js
│   ├── server.js
│   └── package.json
│
└── README.md
```

*Folder names may differ slightly depending on your final project structure.*

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/MultiBot.git
```

### 2. Navigate to the project

```bash
cd MultiBot
```

### 3. Setup the backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
NODE_ENV=development
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=your_gemini_model
CLIENT_URL=http://localhost:5173
```

Start the backend using the development script configured in your backend `package.json`:

```bash
npm run dev
```

### 4. Setup the frontend

Open another terminal:

```bash
cd frontend
npm install
```

Create a `.env` file inside the frontend folder:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

### 5. Open the application

Visit:

```text
http://localhost:5173
```

## 🔑 Environment Variables

| Variable | Description |
|---|---|
| PORT | Backend server port |
| NODE_ENV | Application environment |
| MONGO_URI | MongoDB connection string |
| JWT_SECRET | Secret used to sign JWT tokens |
| GEMINI_API_KEY | Google Gemini API key |
| GEMINI_MODEL | Gemini model identifier |
| CLIENT_URL | Frontend origin |
| VITE_API_URL | Backend API base URL for frontend |

**Security:** Never upload `.env` files, API keys, database credentials, or JWT secrets to GitHub. Use `.env.example` with placeholder values instead.

## 🔄 Application Workflow

1. A user registers or logs in.
2. The user creates a chatbot and assigns its role and allowed topics.
3. The backend saves chatbot information in MongoDB.
4. The user opens a chatbot and starts a conversation.
5. The backend retrieves the chatbot's instructions and conversation history.
6. The Gemini API generates a response based on the chatbot instructions.
7. The conversation and messages are saved in MongoDB.
8. The user can revisit, rename, or delete conversations.

## 🧠 Example Specialized Chatbots

| Chatbot | Responsibility |
|---|---|
| JavaScript Tutor | JavaScript and programming concepts |
| Cooking Assistant | Recipes and cooking guidance |
| Interview Preparation Bot | Interview questions and preparation |
| Fitness Assistant | General fitness and exercise guidance |

Each chatbot is configured for its own specific role and topics.

## 🔮 Future Improvements

- Streaming AI responses.
- Advanced chatbot customization.
- More robust prompt-injection protection.
- Request rate limiting.
- Improved AI error handling.
- Deployment and production monitoring.

## 👨‍💻 Author

**Darshan Janoti**

- GitHub: https://github.com/darshan383
- LinkedIn: https://www.linkedin.com/in/darshan-janoti-09067943a

---

⭐ If you find this project useful, consider giving it a star!

**Built with ❤️ using the MERN Stack and Google Gemini AI.**
