# Mini Project 1 – Student Records API

## Overview
This project is a Node.js backend API to manage student records using Express and MongoDB.  
It lets you perform basic CRUD operations (Create, Read, Update, Delete) on student data through RESTful endpoints.

## Features
- Add new students via POST requests
- View all students with GET requests
- Update details for a student by ID
- Delete students from the database
- Data is stored in MongoDB, modeled with Mongoose

## How to Use

### Installation

1. Clone this repository:
git clone https://github.com/krishna0519/mini-project-1.git

text
2. Install dependencies:
cd mini-project-1
npm install

text

3. Start MongoDB server on your machine.

4. Create a `.env` file:
MONGO_URI=mongodb://localhost:27017/miniproject

text

5. Run the server:
node server.js

text

### API Endpoints

- `GET /students` — Fetch all students
- `POST /students` — Add a new student  
(body: `{ "name": "...", "course": "...", "age": ..., "city": "..." }`)
- `PUT /students/:id` — Update a student by ID  
- `DELETE /students/:id` — Delete a student by ID

You can test all endpoints using Postman or any REST API client.

## Contributing
Open to suggestions and improvements. To contribute, fork the repository, create a pull request, and describe your changes.

## Maintainer
Krishna Reddy ([krishnareddy74v@gmail.com](mailto:krishnareddy74v@gmail.com))
