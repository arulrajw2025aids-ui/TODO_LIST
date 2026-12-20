const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bcrypt = require("bcryptjs");
require("dotenv").config();
const Task = require("./Models/Task");
const User = require("./Models/User");
<<<<<<< HEAD
const { redisClient, connectRedis } = require("./config/redis");
const app = express();
app.use(cors({
    origin: process.env.FRONTEND_URL || "http://localhost:3000"
}));
app.use(express.json());
const clearTaskCache = async () => {
    if (redisClient.isReady) {
        await redisClient.del("tasks");
        console.log("Redis Cache Cleared");
    }
};
=======
const bcrypt = require("bcryptjs");
const { redisClient, connectRedis } = require("./config/redis");
const app = express()
app.use(cors());
app.use(express.json());
mongoose.connect(process.env.MONGO_URI).then(() =>console.log("Database connection ")).catch((err)=>console.log("Database error",err));
>>>>>>> 804e5c37ea41b02d7ee86215873bb2e7638033ec
app.post("/register", async (req, res) => {
    try {
        const { name, email, password } = req.body;
        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(409).json({
                message: "Email Already Registered"
            });
        }
        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new User({
            name: name,
            email: email,
            password: hashedPassword
        });

        await newUser.save();

        res.status(201).json({
            message: "Student Registered Successfully"
        });

    }
    catch (err) {
        console.log(err);

        res.status(500).json({
            message: "Registration Failed"
        });
    }
});


app.post("/login", async (req, res) =>
{
    try
    {
        const { email, password } = req.body;
        const existingUser = await User.findOne({ email });
        if (!existingUser)
        {
            return res.status(401).json({
                message: "Invalid Email or Password"
            });
        }
        const isMatch = await bcrypt.compare(
            password,
            existingUser.password
        );
        if (!isMatch)
        {
            return res.status(401).json({
                message: "Invalid Email or Password"
            });
        }
        res.status(200).json({
            message: "Login Successful",
            name: existingUser.name
        });
    }
    catch (err)
    {
        console.log("Login Error:", err);
        res.status(500).json({
            message: "Login Failed"
        });
    }
});

app.get("/tasks", async (req, res) => {
    try {

        // Check Redis connection
        if (redisClient.isReady) {

            const cachedTasks = await redisClient.get("tasks");

            if (cachedTasks) {
                console.log("Redis Cache HIT");

                return res.status(200).json(
                    JSON.parse(cachedTasks)
                );
            }
        }

        console.log("Redis Cache MISS");

        // Fetch from MongoDB
        const tasks = await Task.find();

        // Save in Redis for 60 seconds
        if (redisClient.isReady) {
            await redisClient.setEx(
                "tasks",
                60,
                JSON.stringify(tasks)
            );
        }

        res.status(200).json(tasks);

    } catch (err) {
        console.error("GET Tasks Error:", err);

        res.status(500).json({
            message: "Unable to fetch tasks"
        });
    }
});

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
    await clearTaskCache();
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
    await clearTaskCache();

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

     await clearTaskCache();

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

     await clearTaskCache();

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
const startServer = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB Connected Successfully");
        await connectRedis();
        console.log("Redis Connected Successfully");
        app.listen(process.env.PORT || 3500, () => {
            console.log("Server running on port 3500");
        });

    } catch (err) {

        console.error("Server Startup Error:", err);

        process.exit(1);
    }
};

startServer();
