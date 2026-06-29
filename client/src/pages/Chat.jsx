import { useEffect, useState } from "react";
import socket from "../socket/socket";


const Chat = () => {


  const [message,setMessage] = useState("");

  const [messages,setMessages] = useState([]);




  useEffect(()=>{


    socket.emit(
      "join-room",
      "support-room"
    );



    socket.on(
      "receive-message",
      (data)=>{


        setMessages(prev => [
          ...prev,
          data
        ]);


      }
    );



    return () => {

      socket.off("receive-message");

    };


  },[]);





  const sendMessage = () => {


    if(!message.trim()) return;



    const data = {

      room:"support-room",

      text:message,

      sender:"user",

      time:new Date().toLocaleTimeString()

    };



    socket.emit(
      "send-message",
      data
    );



    setMessage("");

  };





  return (

    <div className="min-h-screen bg-slate-100 p-6">


      <div className="max-w-2xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden">


        <div className="bg-blue-600 text-white p-5">

          <h1 className="text-2xl font-bold">
            Live Support 💬
          </h1>

          <p className="text-sm">
            🟢 Agent Online
          </p>

        </div>





        <div className="h-[450px] p-5 overflow-y-auto space-y-4">



          {messages.map((msg,index)=>(


            <div

              key={index}

              className={`flex ${
                msg.sender==="user"
                ? "justify-end"
                : "justify-start"
              }`}

            >


              <div

                className={`max-w-xs p-3 rounded-2xl ${
                  
                  msg.sender==="user"

                  ? "bg-blue-600 text-white"

                  : "bg-slate-200 text-slate-800"

                }`}

              >


                <p>
                  {msg.text}
                </p>


                <span className="text-xs opacity-70">

                  {msg.time}

                </span>


              </div>



            </div>


          ))}



        </div>






        <div className="p-5 border-t flex gap-3">


          <input

            value={message}

            onChange={(e)=>setMessage(e.target.value)}

            onKeyDown={(e)=>{

              if(e.key==="Enter")
                sendMessage();

            }}

            placeholder="Type message..."

            className="flex-1 border p-3 rounded-xl"

          />



          <button

            onClick={sendMessage}

            className="bg-blue-600 text-white px-6 rounded-xl"

          >

            Send

          </button>


        </div>



      </div>


    </div>

  );

};


export default Chat;