const express = require("express")
const cors = require("cors")

const app = express()

require("dotenv").config();
console.log(process.env.MONGO_URI);

const User = require("./models/User")
const mongoose = require("mongoose");
const connectDB = require("./config/db");

connectDB();

app.use(cors())
app.use(express.json())



app.post("/users", async(req,res)=>{

    const {email,password} = req.body


    const newUser = await User.create({
        email,
        password
    })
    
    res.json(newUser)
})



app.get("/users", async (req, res) => {

  const users = await User.find();

  res.json(users);

});

app.get("/users/:id", async (req, res) => {

  const user = await User.findById(
    req.params.id
  );

  res.json(user);

});



app.listen(5000,(req,res)=>{
    console.log("server running");
    
}
)