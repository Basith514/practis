const express = require('express');

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
    res.send('Hello World');
});

app.get("/about", (req, res) => {
    res.send("This is the about page");
});

app.get("/contact", (req, res) => {
    res.send("This is the contact page");
});

app.get("/students/:Id/courses/:course", (req, res) => {

    res.json({
        studentId: req.params.Id,
        course: req.params.course
    });


});

app.get("/search", (req, res) => {
    res.json({
        search:req.query.asd,
        brand:req.query.brand

});
});


app.get("/api/students",(req,res)=>

{
    res.json({
        message:"student retrived successfully",
        students:[
            {id:102,name:"John Doe"},
            {id:103,name:"Jane Doe"},
            {id:104,name:"Jim Doe"}
        ]
    });
});

let students = [
    {id:1,name:"juman",age:20,course:"SE"},
    {id:2,name:"shuraim",age:22,course:"CS"},
    {id:3,name:"ashfak",age:21,course:"IT"}
];

//GET all students
app.get("/students-demo",(req,res)=>
{
    res.status(200).json(students);
});
//GET
app.get("/students-demo/:id", (req, res) => {

    const id = Number(req.params.id);

    const student = students.find((s) => s.id === id);

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    res.status(200).json(student);

});
//POST
app.post("/students-demo", (req, res) =>
{
  const newStudent=req.body;

  students.push(newStudent);

  res.status(201).json({
    message:"Student added successfully",
    student:newStudent
  });
});

   //patch
    app.patch("/students-demo/:id",(req,res)=>{
        const id=Number(req.params.id);
        const student=students.find((s)=>s.id===id);

        if(!student){
            return res.status(404).json({
                message:"student not found"
            });
        }

        Object.assign(student,req.body);

        res.status(200).json({
            message:"student updated successfully",
            student:student
        });
    });

    
//PUT
app.put("/students-demo/:id", (req, res) =>
    {
    const id=Number(req.params.id);

    const index=students.findIndex((s)=>s.id===id);

    if(index===-1){
        return res.status(404).json(
            {
                message:"student not found"
            }
        );
    }
    students[index]= {...req.body, id};

    res.status(200).json({
        message:"student updated successfully",
        student:students[index]
    });


    });

   
    //delete
   app.delete("/students-demo/:id",(req,res)=>{

     const id=Number(req.params.id);

     const index=students.findIndex((s)=>s.id===id);

        if(index===-1)
    {
            return res.status(404).json({
                message:"student not found"
            });
    }

        students.splice(index,1);

        res.status(200).json({
            message:"student deleted successfully"
        });
    
   });



app.listen(3000, () => {
    console.log('Server is running on port 3000');
});