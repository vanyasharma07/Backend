const http = require('http');
// creating a server
const server = http.createServer(function(req,res){
    res.end("hello")
});

server.listen(3000);