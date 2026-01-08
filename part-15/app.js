const express = require('express');
const app = express();
const path = require('path');
const cookieParser = require('cookie-parser');
const userModel = require("./models/user");
const bcrypt = require('bcrypt');
const jwt = require("jsonwebtoken");

app.set('view engine','ejs');
// Middleware
app.use(express.json());
app.use(express.urlencoded({extended:true}));// Parse URL-encoded bodies
app.use(express.static(path.join(__dirname,"public")));
app.use(cookieParser())
app.get("/",(req,res)=>{
    res.render("index")
})
app.post("/create",(req,res)=>{
    let {username, email, password , age} = req.body;
    bcrypt.genSalt(10, (err, salt) => {
        bcrypt.hash(password, salt, async(err, hash)=>{
            let createdUser = await userModel.create({
                username,
                email,
                password: hash,
                age
            }); 

            let token = jwt.sign({email}, "secret")
            res.cookie("token",token)
            res.send(createdUser)
        })
    })
})
//making a login route
app.get("/login", (req,res)=>{
    res.render("login")
 })
 app.post("/login",async (req,res)=>{
    let user = userModel.findOne({email: req.body.email})
    if(!user) res.send("something went wrong!")

    bcrypt.compare(req.body.password, user.pasword, (err, result)=>{
        // result == true means password matches
        if(!result) res.send("somehing is wrong!")
        let token = jwt.sign({email: user.email}, "secret") //generating token
        res.cookie("token",token)
        req.send("login successful");
    })
 })
//making a logout route
app.post("/logout", (req,res)=>{
    res.cookie('token',"");
    res.redirect("/");
})
app.listen(3000)