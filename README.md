# WabiSkills 9th Round - Assignment 06

## Project Description

The project is about building a simple web server using Express.js and Node.js . 
And it show how GET AND POST REQUESTS works , and how to handle them .

The server includes two routes . The first one shows a welcome message and the latter one recieves student information.
## Project Setup

First I created a Node.js project with name of assignment and initialized it using `npm init -y`. After that , I installed Express.js using `npm install express`.

## How to Run the Project

To start the server, open the project folder in the terminal and run:

`node server.js`

The server runs on port 3000. When it starts successfully, a message appears in the terminal.

## Routes

### GET `/`

This route shows the welcome message:

> Welcome to WabiSkills 9th Round!

### POST `/register`

This route receives a student's full name, email, and course through `req.body`.

After receiving the information, the server displays the submitted details in the terminal and sends this response:

> Registration Successful!

## Testing

I tested both routes using Thunder Client in VS Code.

The GET request returned the welcome message, and the POST request successfully received the student information and returned the success message.