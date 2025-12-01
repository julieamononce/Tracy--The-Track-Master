import express from"express";
import mongoose from "mongoose";
import bodyParser from "body-parser";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";

import Task from "./models/task.js";

const __filename =fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.use(express.static(path.join(__dirname, "public")));

mongoose.connect("mongodb://localhost:27017/taskdb")
    .then( ()=> console.log("MongoDB connected"))
    .catch( err => console.error("Connection error: ", err));


//CRUD operations
//1. R- Read (get all data from a collection)
app.get("/api/tasks", async(req, res)=> {
    const titles = await Task.find();
    res.json(titles);
});

//2. C-Create user (or add new user)
app.post("/api/tasks", async(req, res)=>{
    try{
        const newTask = new Task(req.body);
        await newTask.save();
        res.status(201).json(newTask)
    }
    catch(err){
        res.status(400).json({message:err.message});
    }
});

//3.D- Delete user by Task
app.delete("/api/tasks/:id", async(req, res)=>{
    try{
        await Task.findByIdAndDelete(req.params.id);
        res.json({message: "Task Deleted"});
    }
    catch(err){
        res.status(400).json({message: err.message});
        
    }
});

//4. U- Update task by ID
app.put("/api/tasks/:id", async (req, res) => {
    try {
    const updated = await Task.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
    });
    res.json(updated);
} catch (err) {
    res.status(400).json({ message: err.message });
}
});

const PORT = 3000;
app.listen(PORT, ()=> console.log(`Server running on http://localhost:${PORT}`));

