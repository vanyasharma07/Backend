const express = require('express');
const app = express();
const path = require('path');
const userModel = require('./models/user');
app.set('view engine', 'ejs');
app.use(express.json())// Middleware to parse JSON bodies
app.use(express.urlencoded({ extended: true })) // Middleware to parse URL-encoded bodies
app.use(express.static(path.join(__dirname, 'public'))); // Serve static files from 'public' directory
app.get('/', (req, res)=>{
    res.render('index');
})
app.get('/read', async(req, res)=>{
    let readUser = await userModel.find()
    res.render('read', {users: readUser});
})
app.post('/create', async(req, res)=>{
    let {name, email, image} = req.body;// Destructure the request body to get name, email, and image
    await userModel.create({ name, email, image });

    res.redirect('/read'); // ✅ IMPORTANT
})
app.get('/delete/:id', async(req, res)=>{
    let deletedUser = await userModel.findOneAndDelete({_id : req.params.id})
    res.redirect('/read');
})
app.get('/edit/:id', async(req, res)=>{
    let editUser = await userModel.findOne({_id : req.params.id})
    res.render('edit', {user: editUser});
})// Update route to handle form submission
app.post('/update/:id', async(req, res)=>{
    let {name, email, image} = req.body;
    let user = await userModel.findOneAndUpdate(
        {_id: req.params.id},
        {name, email, image},
        {new: true }
    );
    res.redirect('/read');
})
app.listen(3000)