require("dotenv").config();
const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const ObjectId = mongoose.ObjectId;


mongoose.connect(process.env.MONGO_URI);
const User = new Schema({
    username: String,
    password: String
})
const Todo = new Schema({
    title: String,
    description: String,
    userId: {
        type: ObjectId,
        ref: "users"
    }
})
const UserModel = mongoose.model("users" , User);
const TodoModel = mongoose.model("todos",Todo);

module.exports = {
    UserModel : UserModel,
    TodoModel : TodoModel
}