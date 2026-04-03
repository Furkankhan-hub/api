console.log("furkan khan");

import express from "express";

const app = express();


app.use(express.json());


let users = [];

app.post("/users", (req, res) => {
    const user = {
        id: users.length + 1,   
        name: req.body.name     
    };

    users.push(user);           

    res.json({
        data: user,
        message: "User added successfully"
    });
});


app.listen(3000, () => {
    console.log("Server is running on http://localhost:3000");
});