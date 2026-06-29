import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { Server } from "socket.io";
import http from "http";
import mongoose from "mongoose";
import Message from "./models/Message.js";


dotenv.config();


const app = express();


const server = http.createServer(app);



const io = new Server(server, {

  cors: {
    origin: "http://localhost:5173",
    methods:["GET","POST"],
  },

});



app.use(cors());

app.use(express.json());




// MongoDB Connection

mongoose
.connect(process.env.MONGO_URI)
.then(()=>{

  console.log("MongoDB Connected ✅");

})
.catch((err)=>{

  console.log(err);

});





app.get("/",(req,res)=>{

  res.json({
    message:"Chat Server Running 🚀"
  });

});






io.on("connection",(socket)=>{


  console.log(
    "User connected:",
    socket.id
  );





  socket.on(
    "join-room",
    (roomId)=>{


      socket.join(roomId);


      console.log(
        "Joined room:",
        roomId
      );


    }
  );







  socket.on(
    "send-message",
    async(data)=>{


      const savedMessage =
        await Message.create(data);



      io.to(data.room).emit(
        "receive-message",
        savedMessage
      );


    }
  );







  socket.on(
    "disconnect",
    ()=>{


      console.log(
        "User disconnected",
        socket.id
      );


    }
  );




});






const PORT =
process.env.PORT || 5000;



server.listen(
PORT,
()=>{

 console.log(
  `Server running on ${PORT}`
 );

}
);