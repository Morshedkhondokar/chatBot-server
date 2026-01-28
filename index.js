import express from "express";
import dotenv from 'dotenv'
import mongoose from "mongoose";
import cors from "cors"
import chatbotRoutes from "./routes/chatbot.route.js";

const app = express();
dotenv.config()
const port = process.env.PORT || 3000;

// middleware
app.use(express.json());
app.use(cors())

// database connection 
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("connected to MongoDB");
  } catch (error) {
    console.log("Error connecting to MongoDB", error);
  }
};
connectDB();



// define route
app.use("/bot/v1",chatbotRoutes)



app.get('/',(req,res)=>{
    res.send("Server is running")
})


app.listen(port, () => {
  console.log(`Server is running on Port ${port}`);
});
