const express = require('express');
const app = express();
const cookieParser = require('cookie-parser');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
app.use(cookieParser())
app.get('/', (req, res) => {

    //jwt token 
    let token = jwt.sign({email:"abc@gmail.com"} , "secret")
    console.log(token)
    res.cookie("token", token)
    res.send('Done');
    // res.cookie("name", "vanya")
    // res.send('Hello World!');

    //bycrypt

    // bcrypt.genSalt(10, (err, salt) => {
    //     bcrypt.hash("myPlaintextPassword",salt,(err, hash) => {
    //         // Store hash in your password DB.
    //         res.send(hash)
    //     });
    // });
});


// Example of comparing a plaintext password with a hashed password

//     bcrypt.compare("myPlaintextPassword", "$2b$10$CwTycUXWue0Thq9StjUM0uJ8D6Pvj6h0b7pQZ6l5r9XH1F6Z8b5eW", (err, result) => {    
//         // result == true
//         console.log(result )
// });
app.get('/reader', (req, res) => {
        // console.log(req.cookies)
        //verify jwt token
        let data = jwt.verify(req.cookies.token , "secret")
        console.log(data)
        res.send('Hello Reader!');
});

app.listen(3000)