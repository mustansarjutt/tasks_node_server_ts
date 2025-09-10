# Backend for Task Management Web App

This is a **Node.js + TypeScript** backend server for a task management web application.  
It provides secure **user authentication** and **task management APIs**, built with industry best practices.

---

## ✨ Features

- **User Authentication**
  - Register with email & password
  - Password hashing with [bcrypt](https://github.com/kelektiv/node.bcrypt.js)
  - Login with [JWT](https://jwt.io/) (JSON Web Token)
  - Email-based OTP verification for account activation

- **Task Management**
  - Create new tasks
  - Update existing tasks
  - Mark tasks as completed
  - Delete tasks
  - Fetch all tasks for a user

- **Security**
  - Passwords hashed using bcrypt
  - Tokens signed with secret keys
  - OTP verification flow for new users

---

## 🛠 Tech Stack

- **Node.js** + **Express**
- **TypeScript**
- **MongoDB**
- **JWT** for authentication
- **bcrypt** for password hashing
- **Nodemailer** for email-based OTPs
- **ZOD** for validation

---