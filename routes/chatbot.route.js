import express from "express";  
import { Message } from "../controllers/chatebot.message.js";


const router = express.Router();

router.post("/message", Message)



export default router;