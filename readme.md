Todo API ( Express)

A simple REST API built using Express.js to manage a list of todos.

## Features
Get all todo
Add a new todo
Update a todo by Id
Delete a todo from list

## Tech Stack

Express.js

📂 Project Setup
1️⃣ Install dependencies
npm install express
2️⃣ Run server
node app.js
🌐 Server
http://localhost:8082
📌 API Endpoints
🔹 1. Home Route
GET/

Response:

Home page!!
🔹 2. Get all todos
GET /todos

Response:

sayan,Arijit,messi
🔹 3. Add new todo
POST /todos

Body (JSON):

{
  "item": "ronaldo"
}

Response:
{
  "message": "task added"
}
🔹 4. Delete a todo
DELETE /todos

Body (JSON):
{
  "item": "sayan"
}

Response:

sayan
🔹 5. Update todo by ID
PUT /todos/:id

Examples:

PUT /todos/1
Body (JSON):

{
  "item": "updated name"
}

Response:

{
  "data": ["updated name","Arijit","messi"],
  "message": "data updated"
}
⚠️ Notes
ID starts from 1 (not 0)
Data is stored in memory (array), so:
Server restart → data lost
No database used
🧠 Improvements (Future Scope)

Add validation
Use unique IDs instead of index
Better error handling


## Author
Sayan