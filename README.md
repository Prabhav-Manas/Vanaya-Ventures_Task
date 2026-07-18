# Dynamic Form Builder

## Overview

Dynamic Form Builder is a Full-Stack application built using React, Node.js, Express.js and MongoDB.

The application fetches a form configuration from the backend, dynamically renders form fields on the frontend, validates user input using Yup, and stores submitted responses in MongoDB.

Authentication is implemented using JWT.

## Features

- User Registration
- User Login
- JWT Authentication
- Protected Routes
- Dynamic Form Rendering
- Dynamic Yup Validation
- Submit Form Responses
- Store Responses in MongoDB
- Add Dynamic Fields
- Remove Dynamic Fields
- React Context API
- React Hook Form

## Tech Stack

### Frontend

- React
- Vite
- React Hook Form
- Yup
- Axios
- Bootstrap
- Context API

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcrypt

## Project Structure

```text
frontend/
    src/
        features/
        context/
        shared/

backend/
    src/
        controllers/
        services/
        routes/
        models/
        middleware/
```

## Installation

Clone the repository

```bash
git clone <repository-url>
```

### Backend

```bash
cd backend
npm install
npm run dev
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

## Environment Variables

### Backend (.env)

```env
PORT=8000
MONGODB_URL=<your-mongodb-uri>
JWT_SECRET=<your-secret>
FRONTEND_URL=http://localhost:5173
```

### Frontend (.env)

```env
VITE_API_URL=http://localhost:8000/api
VITE_APP_NAME=Dynamic Form Builder
VITE_APP_VERSION=1.0.0
```


## Screenshots

### Sign Up

![Signup](screenshots/signup-form.png)

### Sign In

![Signin](screenshots/signin-form.png)
![Signin](screenshots/signin-with-error.png)
![Signin](screenshots/signin-form-wih-error.png)

### Dynamic Form

![dynamic-employee](screenshots/dynamic-employee-form.png)
![select-field](screenshots/dynamic-select-field.png)
![select-field](screenshots/dynamic-select-field2.png)
![select-field](screenshots/dynamic-select-field-options.png)


## API Endpoints

### Authentication

```http
POST /api/auth/signup
```

```http
POST /api/auth/signin
```

### Forms

```http
POST /api/forms/config
```

```http
GET /api/forms/config
```

```http
POST /api/forms/submit
```

## Application Flow

1. Register User
2. Login
3. Receive JWT Token
4. Fetch Dynamic Form Configuration
5. Render Form Dynamically
6. Validate Form Using Yup
7. Submit Responses
8. Save Responses to MongoDB

## Author

Prabhav Manas
