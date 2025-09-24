const express=require("express");
const app=express();
app.use(express.json());

app.post("/data",function(req,res){
    const name=req.body.name;
    if(!name){
        return res.status(400).json("Name is required")
    }
    else{
        return res.status(200).json(`Hello, ${name}`);
    }
})

app.listen(3000)