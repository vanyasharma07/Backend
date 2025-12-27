const express = require('express');
const app = express();
const path = require('path');
const fs = require('fs');

app.set('view engine', 'ejs');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname, 'public')));
app.get('/', (req, res) => {
    fs.readdir('./files', function(err, files){//jab render ho jaaye to andar wala fs.res chalega
        console.log(files);
        res.render('index',{files: files});//index.ejs ko render karna hai aur files variable me files ki list bhejni hai
    })
})
app.get('/edit/:filename',function(req, res){
    res.render('edit', {filename: req.params.filename});//edit.ejs ko render karna hai aur filename variable me filename bhejni hai
})
app.post('/edit', function(req, res) {
    const oldName = req.body.previous;
    let newName = req.body.newname;

    if (!newName.endsWith(".txt")) {
        newName += ".txt";
    }

    fs.rename(`./files/${oldName}`, `./files/${newName}`, function(err) {
        if (err) {
            return res.send("Error renaming file");
        }
        res.redirect('/');
    });
});
app.get('/files/:filename',function(req,res){
    fs.readFile(`./files/${req.params.filename}`, "utf-8", function(err,data){
        if (err) {
            return res.send("File not found");
        }
        res.render('show', {filename: req.params.filename, data: data});
    })
})
app.post('/create-task', function(req, res){
    console.log(req.body);//{ filename: 'newfile.txt' }
    fs.writeFile(`./files/${req.body.title.split('').join('')}.txt`,req.body.details, function(err){})//new file create karne ke liye
    res.redirect('/');//redirect to home page
})//create-task ka post request handle karna hai


app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
});