Todo API (Express.js) – Short README
📌 Overview

This is a simple RESTful Todo API built using Node.js and Express.js.
It supports basic CRUD operations (Create, Read, Update, Delete) using an in-memory JavaScript array.

⚙️ Tech Stack
Node.js
Express.js
JSON (request/response format)
🚀 Setup Instructions
npm install express
node index.js
🌐 Base URL
http://localhost:8082
📌 API Endpoints
🔹 Get all todos
GET /todos
🔹 Add todo
POST /todos

Body:

{
  "item": "task name"
}
🔹 Update todo
PUT /todos/:id

Body:

{
  "item": "updated task"
}
🔹 Delete todo
DELETE /todos/:id
📌 Notes
Data is stored in memory (array)
ID is based on array index + 1
Data resets when server restarts
👨‍💻 Author

Sayan