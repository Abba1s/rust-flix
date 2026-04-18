🚀 Fullstack App

Frontend: React
Backend: Rust (Axum)

This project consists of a React frontend and a Rust backend built with Axum. Both services must be run in separate terminals during development.

project-root/
│
├── frontend/   # React application
└── backend/    # Rust Axum API


⚙️ Prerequisites

Make sure you have the following installed:

Node.js (v16+ recommended)
npm or yarn
Rust (latest stable)
Install via: https://rustup.rs/


🖥️ Backend Setup (Rust + Axum)
1️⃣ Navigate to backend folder

cd backend

2️⃣ Install dependencies

Rust automatically handles dependencies via Cargo.toml.

3️⃣ Run the backend server

cargo run

http://127.0.0.1:8080






🌐 Frontend Setup (React)
1️⃣ Open a new terminal

⚠️ The frontend must run in a separate terminal.

2️⃣ Navigate to frontend folder

cd frontend


3️⃣ Install dependencies

npm install


🔗 Configure Backend Base URL

Create a .env file inside the frontend/ directory:

BASE_URL=http://127.0.0.1:8080



4️⃣ Start the frontend
npm start

The React app will run on:
http://localhost:3000


🔄 Development Workflow

You must run:

🦀 Backend → cargo run
⚛️ Frontend → npm start

In two separate terminals.