# ShopEase – Full Stack E-Commerce Website

## About the Project
ShopEase is a full-stack e-commerce website developed as part of my CodeAlpha Full Stack Development Internship. It allows users to browse products, search and filter items, add products to their cart, register, log in, and place orders.

## Technologies Used
- HTML
- CSS
- JavaScript
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcrypt.js

## Features
- User registration and login
- Secure password hashing
- JWT-based authentication
- Dynamic product listing from MongoDB
- Product search and category filtering
- Product details page
- Shopping cart with quantity controls
- Order placement
- My Orders – order history
- Logout functionality
- Responsive design for mobile and desktop

## Project Structure
```text
ShopEase/
│
├── backend/
│   ├── models/
│   ├── seed.js
│   ├── server.js
│   ├── package.json
│   └── package-lock.json
│
├── index.html
├── style.css
├── script.js
└── README.md
```

## How to Run the Project Locally

### 1. Clone the Repository
```bash
git clone https://github.com/yasmida2007/ShopEase.git
```

### 2. Install Backend Dependencies
```bash
cd ShopEase/backend
npm install
```

### 3. Configure Environment Variables

Create a `.env` file inside the backend folder:

```env
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
PORT=5000
```

Replace the placeholder values with your own credentials. Never upload your `.env` file to GitHub.

### 4. Start the Backend
```bash
node server.js
```

### 5. Open the Website
Open `index.html` using Live Server in VS Code.

## Developer
Developed by **Yasmida**

As part of the **CodeAlpha Full Stack Development Internship**.