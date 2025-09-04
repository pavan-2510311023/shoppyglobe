# 🛍️ ShoppyGlobe

ShoppyGlobe is an Amazon-inspired e-commerce web application built with **React + Redux Toolkit + Vite**.  
It allows users to browse products, add them to the cart, adjust quantities, and proceed to checkout.  

---

## 🚀 Features
- 🏠 Homepage with product listing  
- 🔎 Product detail page  
- 🛒 Shopping cart with add/remove/update quantity  
- 💳 Checkout page  
- 📦 Persistent cart state with Redux Toolkit  
- ⚡ Fast bundling using Vite  
- 🎨 Styled similar to Amazon (Navbar, product cards, responsive layout)  

---

## 🛠️ Tech Stack
- **Frontend:** React, Vite, React Router v6  
- **State Management:** Redux Toolkit  
- **Styling:** CSS (custom Amazon-like styles, Tailwind optional)  

---

## 📂 Project Structure
shoppyglobe/
│── src/
│ ├── components/ # Navbar, Footer, CartItem, ProductList, etc.
│ ├── pages/ # Home, Cart, Checkout, ProductDetail
│ ├── redux/ # cartSlice.js, store.js
│ ├── styles/ # Global styles (Amazon-like)
│ ├── App.jsx # Root app layout with Outlet
│ ├── main.jsx # Entry point with React Router + Redux
│── public/ # Static assets
│── package.json
│── vite.config.js


---

## ⚙️ Installation & Setup
1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/shoppyglobe.git
   cd shoppyglobe


Install dependencies:

npm install


Start development server:

npm run dev


Build for production:

npm run build