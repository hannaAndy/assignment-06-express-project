const express=require('express');
const app=express();

app.use(express.json());

app.get('/',(req,res)=>{
    res.send(' Welcome to WabiSkills 9th Round! ');
});

app.post('/register',(req,res)=>{
 const fullName=req.body.fullName;
 const email=req.body.email;
 const course=req.body.course;

console.log('FullName:-', fullName);
    console.log('Email:-', email);
    console.log('Course:-', course);

 res.send('Registration Successful!');
});

app.listen(3000, ()=>{
    console.log('Server is running on port 3000')
});
