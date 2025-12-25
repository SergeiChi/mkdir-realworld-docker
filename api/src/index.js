const express = require("express");
const app = express();

// Отримуємо значення зі змінних оточення [cite: 67]
const port = process.env.PORT || 3000;
const host = process.env.HOST || 'http://localhost';

app.get("/test", (req, res) => {
    res.send("Server is working correctly");
});

app.listen(port, () => {
    console.log(`API Service is working on port ${port}`);
    console.log(`Host is ${host}`);
});