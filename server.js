import express from "express";
import Sum from "./sum.js";
import multiply from "./multiply.js";
const app=express();
const PORT = 8080;

app.get("/CI",async(req,res)=>{
    res.send("request reached successfully!");
});

app.get("/sum/:a/:b",async(req,res)=>{
    const {a,b} = req.params;
    res.json({
        ans:Sum(parseInt(a), parseInt(b)),
    });
});


app.get("/multiply/:x/:y", async(req,res)=>{
    const{x,y} = req.params;
    res.json({
        ans:multiply(parseInt(x), parseInt(y)),
    });
});

app.listen(PORT, ()=>{
    console.log(`app is listening on this port :  ${PORT}`);
});