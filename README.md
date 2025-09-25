# 🔐 AuthFlow

**AuthFlow** is a secure **Login & Registration system** built with **React.js** (frontend) and **Node.js/Express** (backend).
It provides user authentication using **JWT**, secure password reset with **Nodemailer**, and state management with **Redux Toolkit**.

---

## ✨ Features

* 🔑 **JWT Authentication** for secure user sessions
* 📧 **Password reset via email** using Nodemailer
* 🛡️ **Middleware** to extract user tokens from cookies
* 📋 **Form validation** for email format & password strength
* 🔄 **Redux Toolkit** for global state management
* ⚡ **React Spinners** for loading feedback
* 🎨 **Tailwind CSS** for modern, responsive UI
* 🚪 **Logout functionality** that clears session

---

## 🧩 Tech Stack

* 💻 **Frontend:** React + Tailwind CSS
* ⚙️ **State Management:** Redux Toolkit
* 🚀 **Backend/API:** Node.js + Express
* 🗃️ **Database:** MongoDB
* 🔐 **Authentication:** JWT + Cookies
* 📧 **Email Services:** Nodemailer

---

## 🛠️ Flow

1️⃣ User visits the project URL → lands on **Sign In page** (if not authenticated). 

2️⃣ New users can **Sign Up** with validation (email format, password length).

3️⃣ On successful login/signup → user is redirected to **Home page**.

4️⃣ If password is forgotten → **Reset password email** is sent via Nodemailer.

5️⃣ User resets password → logs in again.

6️⃣ Home page is static but includes a working **Logout button**.

---

## 📦 Libraries Used

| Library            | Purpose                                 |
| ------------------ | --------------------------------------- |
| **React**          | Frontend framework for building UI.     |
| **Axios**          | API requests to backend.                |
| **Redux Toolkit**  | Global state management.                |
| **React Spinners** | Loading feedback during requests.       |
| **Express**        | Backend framework for APIs.             |
| **MongoDB**        | Database for storing users.             |
| **Nodemailer**     | Sending reset password emails.          |
| **JWT**            | Secure authentication & token handling. |
| **Tailwind CSS**   | Styling the frontend.                   |

---

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/Rohan-80800/AuthFlow.git
cd AuthFlow
```

### 2. Install Dependencies

```bash
# Frontend
cd frontend
npm install

# Backend
cd backend
npm install
```

### 3. Run the App

```bash
# Run frontend
cd frontend
npm run dev

# Run backend
cd backend
npm start
```

---

## ⚙️ Environment Variables

Create a `.env` file in the backend folder:

```env
PORT=8000
MONGO_URI=your_mongodb_uri_here
JWT_SECRET=your_secret_key
EMAIL_USER=your_email@example.com
EMAIL_PASS=your_email_password
FRONTEND_URL=http://localhost:5173
```

---

## 📸 Screenshots 

* 🔑 **Sign In Page**
<img width="1919" height="912" alt="Screenshot 2025-09-25 120013" src="https://github.com/user-attachments/assets/b84bd87b-5153-407b-b6ee-b27d86a49712" />



* 🆕 **Sign Up Page**
<img width="1919" height="905" alt="Screenshot 2025-09-25 120036" src="https://github.com/user-attachments/assets/4ec4c5a0-5eb6-45f7-a28a-e719256094d5" />


* 📧 **Password Reset Flow**
<img width="1908" height="911" alt="Screenshot 2025-09-25 120052" src="https://github.com/user-attachments/assets/1217c59e-fe5c-4abb-975f-b11008092c8a" />

<img width="1919" height="908" alt="Screenshot 2025-09-25 120126" src="https://github.com/user-attachments/assets/2d2cbad8-023f-4579-bfe1-6088b0529fc4" />

<img width="1919" height="908" alt="Screenshot 2025-09-25 120146" src="https://github.com/user-attachments/assets/792d1c63-cdb9-49b0-a747-972e9196121b" />


* 🏠 **Home Page**

<img width="1918" height="908" alt="image" src="https://github.com/user-attachments/assets/25dba0d4-2a60-4305-8969-de9f7e1d4272" />

---

