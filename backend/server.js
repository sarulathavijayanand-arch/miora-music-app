const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("MIORA Backend is Running!");
});

app.post("/login", (req, res) => {
    const { email, password } = req.body;

    if (email === "user@miora.com" && password === "miora123") {
        res.status(200).json({
            message: "Login successful!"
        });
    }
    else {
        res.status(401).json({
            message: "Invalid email or password"
        });
    }
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});