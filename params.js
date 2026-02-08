const express = require("express");
const app = express();

app.use(express.json());

app.get("/user", (req, res) => {
    const id = parseInt(req.params.id);

    const user = user.find(u => u.id === id)

    if(!user) {
        return res.status(404).json({message: "user not found"})
    }
    res.status(200).json(user)
})


