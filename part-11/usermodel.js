const mongoose = require('mongoose');
mongoose.connect(`mongodb://127.0.0.1:27017/mongopractice`)
//details of the user model or collection
const userSchema = mongoose.Schema({
    name: String,
    username: String,
    email: String,
})

//creating model
mongoose.model('user',userSchema);//users named model will be created 

//exporting the model
module.exports = mongoose.model('user', userSchema);