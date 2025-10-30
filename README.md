Vibe Commerce

Vibe Commerce is a modern e-commerce cart application built with React (Vite) for the frontend and Node.js + Express + MongoDB for the backend.
It provides an interactive shopping experience with features like adding/removing items, updating carts, calculating totals, and saving orders to a MongoDB database.

Features

Add, Remove, and Update Items in the cart

Checkout System with name and email verification

Order Summary displayed after successful checkout

MongoDB Integration for saving orders

Responsive UI built using modern CSS gradients and shadows

Smooth UX with cart overlay, close button, and total price calculation

Tech Stack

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
MONGO_URI=mongodb+srv://sindhu_s:sindhu2003@cluster1.tgttfhq.mongodb.net/?appName=Cluster1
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

How It Works

User enters their name and email in the input fields.

User can add or remove products from the cart.

Clicking Checkout saves the order (with name, email, and total) to MongoDB.

The app then shows an Order Summary with:

✅ Success message

👤 Customer details

💰 Total amount

🕒 Timestamp

Screenshots

<img width="1920" height="1140" alt="Screenshot 2025-10-30 204928" src="https://github.com/user-attachments/assets/2b1842f1-1fbe-4f5d-9b7f-f48a7ae605c8" />

<img width="1920" height="1140" alt="Screenshot 2025-10-30 205104" src="https://github.com/user-attachments/assets/3844982a-dc4d-4684-ae8f-df1bcc76022c" />

<img width="1920" height="1140" alt="Screenshot 2025-10-30 205134" src="https://github.com/user-attachments/assets/efa33778-9cd1-4e96-91fe-f432400a2b24" />

<img width="1920" height="1140" alt="Screenshot 2025-10-30 205219" src="https://github.com/user-attachments/assets/ca7ef344-48e9-45dd-9c4c-e6a28cc7c914" />

Future Enhancements

Add authentication (Login/Signup)

Implement product quantity updates

Add payment gateway integration

Include product filtering and sorting


Author
Sindhu S
AI/ML Engineer | Web Developer
Passionate about creating impactful and visually appealing web apps.

License

This project is licensed under the MIT License — feel free to modify and use it.



