const express = require('express');
const app = express();
const path = require('path');
const jwt = require('jsonwebtoken');
const {isLoggedIn} = require('../authMiddleware')

app.use(express.json());
const absPathToIdx = path.join(__dirname,'../frontend/index.html');
const absPathToSup = path.join(__dirname,'../frontend/signup.html');
const absPathToSin = path.join(__dirname,'../frontend/signin.html');

const notes=[
    {
        username:'harkirat',
        note:"Harkirat's first note"
    }
];
const users=[
    {
        username:'harkirat',
        password:'harkirat123'
    }
]
//get notes
app.get('/notes',isLoggedIn,(req,res)=>{
    const user = users.find(user=>user.username==req.username);
    const allNotes = notes.filter(note=>note.username==req.username);
    res.json({
        notes:allNotes
    })
})
//add new note
app.post('/notes',isLoggedIn,(req,res)=>{
    const note = req.body.note;
    notes.push({
        username:req.username,
        note:note
    })

    res.json({
        message:"note added"
    })
})
app.post('/signup',(req,res)=>{
    const {username,password} = req.body;
    const user = users.find(user=>user.username==username);
    if(user){res.json({message:'please signin'});return;}
    const newUser = {username,password};
    users.push(newUser);
    res.json({message:'signup successfull'});
})
app.post('/signin',function(req,res){
    const {username,password} = req.body;
    const user = users.find(user=>user.username==username&&user.password==password);
    if(!user){res.json({message:'please signup'});return;}
    const token = jwt.sign({username},'124124');
    res.json({token});
})
app.get('/signup',(req,res)=>{
    res.sendFile(absPathToSup);
})
app.get('/signin',(req,res)=>{
    res.sendFile(absPathToSin);
})
//landing page
app.get('/',(req,res)=>{
    res.sendFile(absPathToIdx);
})

app.listen(3000,()=>{console.log('server running on port 3000')});