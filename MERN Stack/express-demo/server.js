import express from "express";

import studentRoutes from "./routes/studentroutes.js";

const app = express();

// Middleware
app.use(express.json());

// Student API routes
app.use("/api/students", studentRoutes);

// Home route
app.get("/", (req, res) => {
    res.send("Welcome to Student API");
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});