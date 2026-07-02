const express =require("express")

 const app = express()
 const port=3000
app.use(express.json())


var data=[]



function validatemessage(req,res,next){
 if(!sender||!receiver||!message){
        return res.status(400).json({
            error:"need input"
        })
    }
    next()
}
app.post("/messages",validatemessage,(req,res,next)=>{
    const {sender,receiver, message }=req.body;




    const newMessage={

        sender,
        receiver,
        message,
        timestamp:new Date()


    };
    data.push(newMessage)
    res.status(201).json({
        message:"Message send succesfully",
        data:newMessage
    })
})

app.get("/messages",(req,res)=>{
    const messages=[...data].sort(
        (a,b)=> new Date(a.timestamp)- new Date(b.timestamp)
    );
    res.status(200).json(messages)
})



app.listen(port,(()=>{
    console.log("server is running")
}))





