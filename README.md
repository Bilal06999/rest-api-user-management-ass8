# REST API for User Management

## Project Description

This project is a simple **REST API for managing users** built using **Node.js and Express.js**.
It demonstrates CRUD operations (Create, Read, Update, Delete) and follows a **controller and routes structure**.

A simple **HTML UI** is also included so the API can be tested directly in the browser.

---

## Technologies Used

* Node.js
* Express.js
* HTML, CSS, JavaScript (for UI)

---

## Project Structure

```
rest-api-for-user-management
│
├── public
│   └── index.html
│
├── controllers
│   └── userController.js
│
├── routes
│   └── userRoutes.js
│
├── app.js
├── package.json
└── README.md
```

---

## Installation

1. Clone or download the project.

2. Open the project folder in terminal.

3. Install dependencies:

```
npm install
```

4. Start the server:

```
node app.js
```

Server will start on:

```
http://localhost:3000
```

---

## API Endpoints

### Get All Users

```
GET /users
```

### Get Single User

```
GET /users/:id
```

### Create User

```
POST /users
```

Example JSON body:

```
{
  "name": "Ali",
  "email": "ali@example.com"
}
```

### Update User

```
PUT /users/:id
```

Example JSON body:

```
{
  "name": "Updated Name",
  "email": "updated@email.com"
}
```

### Delete User

```
DELETE /users/:id
```

---

## Features

* RESTful API design
* CRUD operations
* Express routing
* Controller pattern
* Simple frontend UI for testing

---

## Learning Outcomes

* Understanding REST APIs
* Using Express routing
* Implementing controller structure
* Handling HTTP methods (GET, POST, PUT, DELETE)

---

## Author

Student Assignment – Backend Development
