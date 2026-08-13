const express = require("express");

const app = express();

const PORT = 3000;

app.get("/", (req, res) => {
    res.send("Hello from my DevOps project!");
});

app.listen(PORT, () => {
    console.log(`Application running on port ${PORT}`);
});