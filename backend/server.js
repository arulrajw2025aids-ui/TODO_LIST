const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();
const cors = require("cors");
const Task = require("./Models/Task");
const app = express()
app.use(cors());
app.use(express.json());
mongoose.connect(process.env.MONGO_URI).then(() =>console.log("Database connection ")).catch((err)=>console.log("Database error",err));
app.get("/tasks", async (req,res)=>{
    try{
      const tsk = await Task.find();
       res.json(tsk)
    }

    catch(err){
      res.status(500).json({message:err.message})
    }
})

app.post("/newtsk",async (req,res)=>{
  try{
    const newtsk = new Task({
      title : req.body.title,
      description : req.body.description,
      priority : req.body.priority,
      status : req.body.status,
      dueDate : req.body.dueDate
    })
    const savedtsk = await newtsk.save();
    res.status(201).json(savedtsk);
  }
  catch(err)
  {
    res.status(400).json({message:"not found"});
  }
});

app.put("/updatetask/:id",async(req,res)=>{
  try{
    const updtsk = await Task.findByIdAndUpdate(
    req.params.id,
    {
      title : req.body.title,
      description : req.body.description,
      priority : req.body.priority,
      status : req.body.status,
      dueDate : req.body.dueDate
    },
    {
      new : true,
      runValidators : true
    })
    if(!updtsk){
      return res.status(404).json({message:"task not found"});
    }
    res.json({
      message:"Task updated",
      task : updtsk
    })
  }

  catch(err)
  {
    res.status(400).json({message:"not found"})
  }
})

app.delete("/deletetask/:id",async(req,res)=>{
  try{
    const deltsk = await Task.findByIdAndDelete(req.params.id);

    if(!deltsk){
      return res.status(404).json({message:"task not found"});
    }
    res.json({message:"task deleted successfully"});
  }

  catch(err)
  {
    res.status(400).json({message:"not found"})
  }

})

app.patch("/updatetask/:id",async(req,res)=>{
  try{
    const updtsk = await Task.findByIdAndUpdate(
      req.params.id,
      {
        status : req.body.status
      },
      {
        new : true,
        runValidators : true
      }
    )
    if(!updtsk){
      return res.status(404).json({message:"task not found"});
    }
    res.json({
      message:"Task updated",
      task : updtsk
    })
  }

  catch(err)
  {
    res.status(400).json({message:"not found"})
  }
})

app.listen(process.env.PORT || 3500,()=>{
  console.log("server is running on port 3500")
})