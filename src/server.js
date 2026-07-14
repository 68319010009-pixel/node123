const express = require("express");
const app = express();
app.use(express.json());

app.get("/", (req, res) => {
    res.send("API is working!");
});

app.post("/login", (req, res) => {
    const { username, password } = req.body;
    if (username === "admin" && password === "1234") {
        return res.json({ message: "Login Success!" });
    }
    return res.status(401).json({ message: "Login Failed" });
});

app.listen(3000, "0.0.0.0", () => {
    console.log("Server is running on port 3000");
});