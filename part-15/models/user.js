const mongoose = require('mongoose');
// Connect to MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/authtestapp")
.then(() => console.log("MongoDB connected"))
.catch(err => console.log(err));
// Define user schema
const userSchema = new mongoose.Schema({
    username: String,
    email: String,
    password: String,
    age : Number
})
// Create user model
module.exports = mongoose.model("user", userSchema)