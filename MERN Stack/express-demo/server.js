import express from "express";

import monrgan from"morgan";

import studentRoutes from "./Routes/studentroutes.js";

const app = express();


// Middleware
app.use(express.json());
app.use(monrgan("dev"));

//custom middleware to log requests
const requestLogger = (req, res, next) => 
{
    console.log("Request method:",req.method);
    console.log("Request url:",req.url);
    console.log("Request Time:",new Date().toDateString());

    next();
}


// const mymiddleware = (req, res, next) => 
//     {
//   console.log("middleware executed");
//   next();
// };

app.use(requestLogger);

// Student API routes
app.use("/api/students", studentRoutes);

// Home route
app.get("/", (req, res) => {
    res.send("Welcome to Student API");
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});