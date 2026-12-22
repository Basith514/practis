import express from "express";

import monrgan from"morgan";

import errorhandler from "./middleware/errormiddleware.js";

import studentRoutes from "./Routes/studentroutes.js";

const app = express();

app.set("view engine", "ejs");

// Middleware
app.use(express.json());
app.use(monrgan("dev"));
app.use(express.static("public"));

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

//EJS route
app.get("/welcome", (req, res) => {
   res.render("welcome",
    {
        title:"Welcome",
        name:"juman",
        course:"CS"
    }
   );
});

//student page route
app.get("/students-page", (req, res) => 
{
 const students=[
    {id:1,name:"juman",age:20,course:"CS"},
    {id:2,name:"shuraim",age:15,course:"auto mobile"},
    {id:3,name:"sara",age:25,course:"CS"},
    {id:4,name:"ali",age:30,course:"CS"}
 ];
  res.render("student",{title:"Student Page", students:students});
});

app.get("/studentinfo", (req, res) => {
    res.render("studentinfo",
        {
            title:"Student Info",
            name:"juman",
            age:20
        }
    );
});

app.get("/student-info",(req,res)=>{
    res.render("student-info",
    {
        name:"shuraim",
        age:15,
        course:"auto mobile"
    }
   );
});

//about page EJS
app.get("/about", (req, res) => {
    res.render("about", {
        title: "Aboutus"
    }
   );
});

//contact page EJS
app.get("/contact-page", (req, res) => {
    res.render("contact-page", {
        title: "Contact Us"
    }
   );
});

app.use(express.static("public"));


app.use(errorhandler);

app.listen(3000, () => {
    console.log("Server running on port 3000");
});