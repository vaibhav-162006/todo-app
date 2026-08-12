const express = require("express");
const app = express();
const jwt = require("jsonwebtoken");

const { authMiddleware } = require("./middleware");
const { TodoModel, UserModel } = require("./db");

app.use(express.json());


// SIGNUP
app.post("/signup", async (req, res) => {
    const username = req.body.username;
    const password = req.body.password;

    const userE = await UserModel.findOne({
        username: username,
        password: password
    });

    if (userE) {
        res.status(403).json({
            message: "User with username exists"
        });
        return;
    }

    const newUser = await UserModel.create({
        username: username,
        password: password
    });

    res.json({
        id: newUser._id
    });
});


// SIGNIN
app.post("/signin", async (req, res) => {
    const username = req.body.username;
    const password = req.body.password;

    const user = await UserModel.findOne({
        username: username,
        password: password
    });

    if (user) {
        const token = jwt.sign(
            {
                userId: user._id
            },
            process.env.JWT_SECRET
        );

        res.json({
            token: token
        });
    } else {
        res.status(403).json({
            message: "Invalid Credential"
        });
    }
});


// CREATE TODO
app.post("/todo", authMiddleware, async (req, res) => {
    const userId = req.userId;
    const title = req.body.title;
    const description = req.body.description;

    await TodoModel.create({
        title,
        userId,
        description
    });

    res.json({
        message: "Todo Created"
    });
});


// DELETE TODO
app.delete("/todo/:todoId", authMiddleware, async (req, res) => {
    const userId = req.userId;
    const todoId = req.params.todoId;

    const todo = await TodoModel.findOne({
        _id: todoId,
        userId: userId
    });

    if (todo) {
        await TodoModel.deleteOne({
            _id: todoId,
            userId: userId
        });

        res.json({
            message: "Todo Deleted"
        });
    } else {
        res.status(403).json({
            message: "Todo Not Found"
        });
    }
});


// GET MY TODOS
app.get("/todos", authMiddleware, async (req, res) => {
    const userId = req.userId;

    const todos = await TodoModel.find({
        userId
    });

    res.json({
        todos
    });
});


// GET ALL TODOS + USERNAME
app.get("/alltodos", async (req, res) => {
    const todos = await TodoModel
        .find()
        .populate("userId", "username");

    res.json({
        todos
    });
});


app.listen(3000);