const express = require('express');
const app = express();
//require the m=user model
const userModel = require('./usermodel');
app.get('/', (req, res) => {
    res.send('Hello World!')
})
//create
app.get('/create',async (req,res)=>{
   let createdUser = await userModel.create({
        name:'John Doe',
        username:'johndoe',
        email:"john@gmail.com"
})
res.send(createdUser)//send the created user as response
})
//update
app.get('/update',async (req,res)=>{
    let updatedUser = await userModel.findOneAndUpdate({username: "johndoe" }, {name:"John Smith"},{new:true})
 res.send(updatedUser)//send the created user as response
 })
 //read
app.get('/read',async (req,res)=>{
        let users = await userModel.find({username:"johndoe"});
        res.send(users);//send all users as response
})//gives array of users
//delete
app.get('/delete',async (req,res)=>{
    let deletedUser = await userModel.findOneAndDelete({name:"John Smith"})
    res.send(deletedUser);//send deleted user as response
})//gives deleted user
//app.listen(3000)