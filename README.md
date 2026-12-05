# PassOP – Password Manager

PassOP is a full-stack password manager project built to manage website credentials through a simple and interactive interface.

## Features

- Add website credentials.
- View saved passwords.
- Edit existing credentials.
- Delete saved credentials.
- Store password records in MongoDB.
- Interactive React-based user interface.

## Tech Stack

**Frontend**
- React
- Vite
- Tailwind CSS
- Framer Motion
- Lucide React

**Backend**
- Node.js
- Express.js
- MongoDB
- MongoDB Node.js Driver

## Project Structure

```text
password-manager/
├── backend/
│   ├── package.json
│   └── servar.js
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/namannssofficial/password-manager.git
cd password-manager
```

### 2. Install frontend dependencies

```bash
npm install
```

### 3. Install backend dependencies

```bash
cd backend
npm install
```

### 4. Configure the backend

Create a `.env` file in the backend folder and configure your environment variables as needed.

### 5. Start the backend

Check the backend entry point and configure its start script before running it.

### 6. Start the frontend

Open another terminal in the project root:

```bash
npm run dev
```

## Important Security Notice

This project is currently an educational development project. The inspected backend code does not implement password encryption or user authentication.

Do not store real or sensitive passwords in this version.

## Future Improvements

- Password encryption.
- User authentication.
- Improved input validation.
- Secure API configuration.
- Deployment and production security.

## Author

**Naman Singh Sawhney**

GitHub: [@namannssofficial](https://github.com/namannssofficial)

---

*Built as a full-stack web development project.*