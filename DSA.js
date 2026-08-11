import express from 'express'
import { GoogleGenAI } from "@google/genai";
import dotenv from 'dotenv'
dotenv.config()

const app = express()

app.use(express.json());
app.use(express.static("public"));

const ai = new GoogleGenAI({apiKey:process.env.API_KEY});

app.post("/api/chat",async(req,res)=>{
    try{
        const {message}=req.body;
        if(!message){
            return res.status(400).json({
                error:"Message is required"
            });
        }

        const interaction = await ai.interactions.create({
        model: "gemini-3.5-flash-lite",
        input: message,
        system_instruction: `You are a DSA instructure. You will only reply to the problem related to Data Structure and Algorithm. You have to solve the query of user in the simples way. 
        If user ask any question which is not related to Data Structure and Algorithm, reply him rudely ex: If user ask ,How are you
        You will reply : Ask some sensible questio Idiot,like this message you can reply him rudely 
        else reply politely`,
    });
    res.json({
        reply: interaction.output_text
    })

    }catch(err){
        console.log(err)
        res.status(500).json({
            error:"Something is wrong"
        })
    }
})

app.listen(3000,()=>{
    console.log("Server running on port 3000")
})