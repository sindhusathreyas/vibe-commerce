🛍️ Vibe Commerce

Vibe Commerce is a modern e-commerce cart application built with React (Vite) for the frontend and Node.js + Express + MongoDB for the backend.
It provides an interactive shopping experience with features like adding/removing items, updating carts, calculating totals, and saving orders to a MongoDB database.

🚀 Features

🛒 Add, Remove, and Update Items in the cart

💳 Checkout System with name and email verification

✅ Order Summary displayed after successful checkout

💾 MongoDB Integration for saving orders

✨ Responsive UI built using modern CSS gradients and shadows

🧭 Smooth UX with cart overlay, close button, and total price calculation

🧰 Tech Stack

Frontend: React (Vite), HTML, CSS, JavaScript
Backend: Node.js, Express.js
Database: MongoDB (Atlas Cluster)

⚙️ Setup Instructions
1️⃣ Clone the Repository
git clone https://github.com/yourusername/vibe-commerce.git
cd vibe-commerce

2️⃣ Setup Backend
cd backend
npm install

Create a .env file inside /backend:
MONGO_URI=your_mongodb_connection_string
PORT=5000

Start the backend server:
npm run dev


If successful, you’ll see:

✅ MongoDB Connected
Server running on port 5000

3️⃣ Setup Frontend
cd ../frontend
npm install
npm run dev


Frontend will run on:
👉 http://localhost:5173

Backend runs on:
👉 http://localhost:5000
