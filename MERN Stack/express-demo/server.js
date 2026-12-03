const express = require('express');

const app = express();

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


app.listen(3000, () => {
    console.log('Server is running on port 3000');
});