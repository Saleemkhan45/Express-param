const express = require("express");
const app = express();

app.use(express.json())

app.post("/users", (req, res) => {
    const {name, email} = req.body;

    if(!name || !email) {
        return res.status(400).json({message: 
            "name and email are required"
        })
    }
    const newUser = {
        id: users.length + 1,
        name, email
    };
    users.push(newUser)
    res.status(201).json(newUser)
})

