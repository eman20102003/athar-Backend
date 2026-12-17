<div align="center">

# Athar — Backend

**The backend for Athar, an Arabic digital library platform that enables users to browse, purchase, read, and manage e-books through a secure RESTful API.**

<br />

[![Live API](https://img.shields.io/badge/Live_API-Render-46E3B7?style=for-the-badge)](https://athar-backend-xdye.onrender.com/)
[![Frontend](https://img.shields.io/badge/Frontend-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://athar-lac-nine.vercel.app/)

<br />

![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express.js-000000?style=flat-square&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=flat-square&logo=mongodb&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-000000?style=flat-square&logo=jsonwebtokens&logoColor=white)
![Stripe](https://img.shields.io/badge/Stripe-635BFF?style=flat-square&logo=stripe&logoColor=white)
![Cloudinary](https://img.shields.io/badge/Cloudinary-3448C5?style=flat-square&logo=cloudinary&logoColor=white)
![OpenAI](https://img.shields.io/badge/OpenAI-412991?style=flat-square&logo=openai&logoColor=white)

</div>

---

## Overview

Athar Backend is responsible for handling all core platform operations, including:

| Area | Responsibility |
| --- | --- |
| **Authentication** | User authentication and authorization |
| **Books** | Book management |
| **Payments** | Secure online payments |
| **Libraries** | User libraries and purchased books |
| **Reviews** | Reviews and ratings |
| **Progress** | Reading progress and activity |
| **AI** | AI assistant integration |
| **Files** | File management for book covers and PDF files |

The system is designed with a modular architecture that separates responsibilities into controllers, models, routes, middleware, and utility modules, making the project easier to maintain and extend.

---

## Technologies

| Technology | Purpose |
| --- | --- |
| **Node.js** | JavaScript runtime |
| **Express.js** | REST API framework |
| **MongoDB** with **Mongoose** | Database and ODM |
| **JWT** | Authentication and authorization |
| **bcryptjs** | Password hashing |
| **Multer** | File upload handling |
| **Cloudinary** | Cloud storage for images and PDF files |
| **Stripe** | Online payment processing |
| **OpenAI API** | AI-powered assistant integration |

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

| Folder | Description |
| --- | --- |
| **config/** | Contains configuration files for external services and database connections. |
| **controllers/** | Implements the business logic for handling API requests and responses. |
| **middleware/** | Provides reusable middleware such as authentication, authorization, and request processing. |
| **models/** | Defines the MongoDB schemas and data models used throughout the application. |
| **routes/** | Organizes all REST API endpoints and connects them to their corresponding controllers. |
| **utils/** | Includes reusable helper functions shared across the project. |
| **validators/** | Validates incoming request data before it reaches the business logic. |
| **app.js** | Configures the Express application, middleware, and API routes. |
| **server.js** | Starts the server and initializes the application. |

---

## Architecture

The backend follows a layered architecture:

```text
Request → Routes → Middleware → Controllers → Models → MongoDB
```

| Layer | Responsibility |
| --- | --- |
| **Routes** | Receive incoming HTTP requests |
| **Middleware** | Process authentication and request validation |
| **Controllers** | Implement the application's business logic |
| **Models** | Interact with MongoDB using Mongoose |
| **Utilities** | Provide shared helper functions used across multiple modules |

This separation of concerns improves code readability, maintainability, and scalability as the project grows.

---

<div align="center">

**[Live API](https://athar-backend-xdye.onrender.com/)** &nbsp;•&nbsp; **[Frontend](https://athar-lac-nine.vercel.app/)**

</div>
