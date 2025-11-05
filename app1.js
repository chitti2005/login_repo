const express = require('express');
const server = express();
server.use(express.json());

let userP =[];

// POST request — to store profile data
server.post('/profile', (request, response) => {
    const name = request.body.name;
    const age = request.body.age;
    const usn = request.body.usn;
    const email = request.body.email;
    const password = request.body.password;

    userP = { name, age, usn, email, password };

    response.send("Profile data received successfully");
});


server.get('/profile', (request, response) => {

    response.send(userP);
});

// Start server
server.listen(4002, () => {
    console.log('Server started on port 4000');
});
