const express = require('express');
const app = express();
const path = require("path");

//to use our forms -->(setting up parser middleware)
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
//setting up public static files
app.use(express.static(path.join(__dirname, 'public')));//path.join adds public folder to the path
//setting up ejs
app.set('view engine', 'ejs');

app.get('/', function(req, res) {
    // res.send('Hello, World!');
    //now we'll use ejs to render a view    
    res.render('index');
})
//dynamic route creation
app.get('/profile/:vanya', function(req, res) {
    const name = req.params.vanya//accessing dynamic parameter from url
    res.send( `${name}  Profile Page`);
})

app.listen(3000, function(){
    console.log('Server is running on http://localhost:3000');
})

