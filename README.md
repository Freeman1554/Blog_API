# Blog API

A RESTful Blog API built with authentication and authorization, allowing registered users to create articles and comments securely.

## Features

* User Registration
* User Login Authentication
* JWT-based Authorization
* Create, Read, Update, and Delete (CRUD) Articles
* Create, Read, Update, and Delete (CRUD) Comments
* Protected Routes
* Role-based Access Control
* Secure Password Hashing
* Input Validation and Error Handling
* Search Articles
* Pagination for Articles

## Tech Stack

* Node.js
* Express.js
* MongoDB 
* JWT (JSON Web Tokens)
* bcrypt
* Mongoose 
* Joi


### Authentication
* Authorization Rules
* Users must register before accessing protected features.
* Only authenticated users can create articles.
* Only authenticated users can comment on articles.
* Authors can edit or delete their own articles.
* Comment owners can edit or delete their own comments.

#### API Workflow
* Register a new account.
* Login to obtain a JWT token.
* Include the token in the Authorization header.
* Create and manage articles.
* Add comments to articles.
* Search and browse articles using pagination.

## API Endpoints

```http
POST /api/auth/sign-up
```

**Request Body**

```json
{
  "username": "john_doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response**

```json
{
  "message": "User registered successfully"
}
```

---

#### Login User

```http
POST /api/auth/login
```

**Request Body**

```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response**

```json
{
  "token": "jwt_token_here"
}
```

## Articles

### Get All Articles

```http
GET /api/articles
Search and Pagination

* You can search articles and paginate results using query parameters.

Example Request
GET /api/articles?search=parents&page=1&limit=10
Query Parameters
Parameter	Type	Description
search	string	Search articles by title or content
page	number	Page number (default: 1)
limit	number	Number of articles per page (default: 10)
```

### Get Single Article

```http
GET /api/articles/:id
```

### Create Article (Protected)

```http
POST /api/articles
```

**Headers**

```http
Authorization: Bearer <token>
```

**Request Body**

```json
{
  "title": "My First Blog Post",
  "content": "Article content goes here..."
}
```

### Update Article (Author Only)

```http
PUT /api/articles/:id
```

### Delete Article (Author Only)

```http
DELETE /api/articles/:id
```

---

### Create Comment (Protected)

```http
POST /api/articles/:articleId/comments
```

**Headers**

```http
Authorization: Bearer <token>
```

**Request Body**

```json
{
  "content": "Great article!"
}
```

### Update Comment (Comment Owner Only)

```http
PUT /api/comments/:id
```

### Delete Comment (Comment Owner Only)

```http
DELETE /api/comments/:id
```


## Authentication & Authorization

This API uses JWT Authentication.

Protected routes require a valid access token:

```http
Authorization: Bearer <your_jwt_token>
```

### Authorization Rules

* Only authenticated users can create articles.
* Only authenticated users can create comments.
* Users can only update or delete their own articles but must be authencated.
* Users can only update or delete their own comments but must be authencated.

## Installation

### Clone the Repository

```bash
git clone https://github.com/Freeman1554/Blog_API
cd blog-api
```

### Install Dependencies

```bash
npm install
```

### Run the Application

Development:

```bash
npm run dev
```

Production:

```bash
npm start
```

## Project Structure

```text
WEEk9-BLOG-API/
├── controllers/
├── middleware/
├── models/
├── routes/
├── services/
├── utils/
├── config/
└── app.js
```

---

## Error Responses

Example:

```json
{
  "success": false,
  "message": "Unauthorized access, no token"
}
```

---

## Future Improvements

* Refresh Tokens
* User Profiles
* Article Categories
* Tags
* Likes and Reactions
* Admin Dashboard

---

## Author

Developed by [Agu Michael Uche]
