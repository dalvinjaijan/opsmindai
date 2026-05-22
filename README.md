# OpsMind AI

OpsMind AI is an AI-powered document assistant built using the MERN stack and Retrieval-Augmented Generation (RAG) architecture.
The platform allows users to upload documents, process them into embeddings, store them in a vector database, and interact with them using an AI chatbot.

---

# Features

* User authentication using JWT
* PDF/document upload support
* Document text extraction
* Text chunking for efficient retrieval
* Embedding generation
* Vector database integration
* AI-powered chat system
* Streaming AI responses
* Chat history management
* Cloud-based file storage

---

# Tech Stack

## Frontend

* React
* Tailwind CSS
* vite
* Axios

## Backend

* Node.js
* Express.js
* JavaScript

## Database

* MongoDB atlas
* Mongoose

## AI / RAG

* Groq API
* Llama 3.1 Model
* Embeddings
* Vector Search
* RAG Architecture

## Cloud

* AWS S3

---

# Project Architecture

```text
User Uploads PDF
        ↓
Text Extraction
        ↓
Document Chunking
        ↓
Embedding Generation
        ↓
Store Embeddings in Vector Database
        ↓
User Asks Question
        ↓
Similarity Search
        ↓
Relevant Chunks Retrieved
        ↓
Context Sent to LLM
        ↓
Streaming AI Response
```

---

# Authentication Flow

1. User signs up or logs in
2. JWT access token is generated
3. Refresh token is stored securely
4. Protected routes verify token
5. Access token refresh mechanism handles expiration

---

# Installation

## Clone Repository

```bash
git clone https://github.com/dalvinjaijan/opsmindai.git
cd opsmindai
```

---

# Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file for backend and frontend:

```env for backend
PORT=port_number
MONGO_URI=your_mongodb_connection
JWT_ACCESS_SECRET=your_jwt_access_secret
JWT_REFRESH_SECRET=your_jwt_refresh_secret
GROQ_API_KEY=your_groq_api_key
AWS_BUCKET_NAME=your_aws_bucket_name
AWS_ACCESS_KEY=your_aws_acCess_key
AWS_SECRET_KEY=your_AWS_secret
AWS_REGION=aws_region_selected
```

```env for frontend
VITE_BACKEND_API=your_backend_url
```

Run backend:

```bash
npm run dev
```

---

# Frontend Setup

```bash
npm create vite@latest frontend
cd frontend
npm install
npm run dev
```

---

# How RAG Works in OpsMind AI

## 1. Document Upload

Users upload PDF/documents.

## 2. Text Extraction

The system extracts text from uploaded files.

## 3. Chunking

Large text is split into smaller chunks with overlap.

## 4. Embedding Generation

Each chunk is converted into embeddings.

## 5. Vector Storage

Embeddings are stored in a vector database.

## 6. Query Processing

When the user asks a question, similarity search retrieves the most relevant chunks.

## 7. AI Response Generation

The retrieved context is sent to the LLM to generate accurate answers.

---

# Streaming Responses

The application supports real-time AI response streaming.

Instead of waiting for the entire response:

* Tokens are streamed progressively
* Users receive responses instantly
* Improves overall user experience

---

# Folder Structure

```text
OpsMindAI
│
├── frontend
|   ├── public
│   ├── src
│   |   ├── components
│   |   ├── api
│   |   ├── assets
|   |   ├── context 
|   |   ├── route
│   |   └── utils
|   ├── App.jsx
|   ├── main.jsx
│
├── backend
|   ├── src
│   |   ├── controllers
│   |   ├── routes
│   |   ├── middleware
│   |   ├── models
│   |   ├── utils
|   |   ├── services
│   |   └── app.js
│   ├── server.js
└── README.md
```

---

# Challenges Faced

* Implementing streaming AI responses
* Managing JWT authentication securely
* Handling large document uploads
* Optimizing chunk retrieval
* Maintaining conversation context
* Deployment and server configuration

---


# Learning Outcomes

Through this project, the following concepts were explored:

* MERN Stack Development
* JWT Authentication
* RAG Architecture
* Embeddings & Vector Databases
* AI Integration
* Streaming Responses
* Cloud Deployment

---

# Author

Developed by Dalvin Jaijan and Harekrishna Gouda.

---

