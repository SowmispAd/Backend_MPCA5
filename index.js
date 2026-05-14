require('dotenv').config();
const express = require("express");

const mongoose = require("mongoose");
const {
    createTask,
    getTasks,
    updateTask,
    deleteTask
} = require("./controllers/task.controller.js");
const { register,login } = require('./controllers/auth.controller.js');
const app  = express();
app.use(express.json())
mongoose.connect(process.env.MONGO_URI)
app.post("/register",register);
app.post("/login",login)
app.post("/tasks",createTask); 
app.post("/tasks",createTask); 
app.get("/tasks",getTasks);
app.put("/tasks/:id",updateTask);
app.delete("/tasks/:id",deleteTask);
app.listen(process.env.PORT)