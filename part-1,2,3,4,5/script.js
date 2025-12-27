const fs = require('fs');

// fs.writeFile("hey.text", "hello there", function(err){
//     if(err) console.err(err);
//     else console.log("done")
// })  //write


// fs.appendFile("hey.text", ". how are you?", function(err){
//     if(err) console.err(err);
//     else console.log("done")
// })  //append


// fs.rename("hey.text", "newHey.text", function(err){
//     if(err) console.err(err);
//     else console.log("done")
// })  //rename


// fs.copyFile("newHey.text", "./copy/newfile.txt", function(err){
//     if(err) console.error(err);
//     else console.log("done")
// }) //copy


// fs.unlink("newHey.text", function(err){
//     if(err) console.err(err);
//     else console.log("removed")
// }) //delete the file 

fs.rmdir("./copy", {recursive: true},function(err){
    if(err) console.err(err);
    else console.log("done")
})// remove a directory 
