# Athar — Backend

The backend for **Athar**, an Arabic digital library platform that enables users to browse, purchase, read, and manage e-books through a secure RESTful API.

**Live API:** [https://athar-backend-xdye.onrender.com/](https://athar-backend-xdye.onrender.com/)
**Frontend:** [https://athar-lac-nine.vercel.app/](https://athar-lac-nine.vercel.app/)

---

## Overview

Athar Backend is responsible for handling all core platform operations, including:

* User authentication and authorization
* Book management
* Secure online payments
* User libraries and purchased books
* Reviews and ratings
* Reading progress and activity
* AI assistant integration
* File management for book covers and PDF files

The system is designed with a modular architecture that separates responsibilities into controllers, models, routes, middleware, and utility modules, making the project easier to maintain and extend.

---

## Technologies

* **Node.js** – JavaScript runtime
* **Express.js** – REST API framework
* **MongoDB** with **Mongoose** – Database and ODM
* **JWT** – Authentication and authorization
* **bcryptjs** – Password hashing
* **Multer** – File upload handling
* **Cloudinary** – Cloud storage for images and PDF files
* **Stripe** – Online payment processing
* **OpenAI API** – AI-powered assistant integration

---

## Project Structure

```text
src/
├── config/          # Application and service configurations
├── controllers/     # Business logic for each API endpoint
├── middleware/      # Authentication and authorization middleware
├── models/          # MongoDB data models
├── routes/          # API route definitions
├── utils/           # Helper and utility functions
├── validators/      # Request validation
├── app.js           # Express application configuration
└── server.js        # Application entry point
```

### Directory Description

| Folder           | Description                                                                                 |
| ---------------- | ------------------------------------------------------------------------------------------- |
| **config/**      | Contains configuration files for external services and database connections.                |
| **controllers/** | Implements the business logic for handling API requests and responses.                      |
| **middleware/**  | Provides reusable middleware such as authentication, authorization, and request processing. |
| **models/**      | Defines the MongoDB schemas and data models used throughout the application.                |
| **routes/**      | Organizes all REST API endpoints and connects them to their corresponding controllers.      |
| **utils/**       | Includes reusable helper functions shared across the project.                               |
| **validators/**  | Validates incoming request data before it reaches the business logic.                       |
| **app.js**       | Configures the Express application, middleware, and API routes.                             |
| **server.js**    | Starts the server and initializes the application.                                          |

---

## Architecture

The backend follows a layered architecture where:

* **Routes** receive incoming HTTP requests.
* **Middleware** processes authentication and request validation.
* **Controllers** implement the application's business logic.
* **Models** interact with MongoDB using Mongoose.
* **Utilities** provide shared helper functions used across multiple modules.

This separation of concerns improves code readability, maintainability, and scalability as the project grows.
