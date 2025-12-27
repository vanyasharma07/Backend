import express from 'express';
const app = express();
//middlewares
app.use(express.json());//read json data from request body
app.use(express.urlencoded({extended:true}));//read data from form submit
app.get('/', function(req, res){
    res.send("Home Page");
})

app.get('/profile', function(req, res){
    res.send("Hello there, I am Vanya");
})

app.use((err, req, res, next) => { 
    console.error(err.stack);
    res.send(500).send("Errorrrrr");
})

app.listen(4000, function(){
    console.log("Server is running on port 4000");
})