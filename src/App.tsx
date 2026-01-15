import { useEffect, useRef, useState } from 'react'
import './App.css'

function App() {
  const [sent,setSent]=useState("");
  const [message,setMessage]= useState([""]);
  const wsRef = useRef<WebSocket | null >(null);
  
//trigger the connection when the app mounts
  useEffect(()=>{
      const ws = new WebSocket("ws://localhost:8080");
      ws.onmessage=(event)=>{
        setMessage(m=>[...m,event.data]);
      }

      wsRef.current=ws;
      ws.onopen=()=>{
        ws.send(JSON.stringify({
          type:"join",
          payload :{
            roomId:"1001"
          }
        }))
      }

  },[]);

  function forward(){
    wsRef.current.send(JSON.stringify({
      type : "chat",
      payload :{
        message : sent
      }
    }))
  }

  return <div className='h-screen flex justify-center items-center'>
    <div>
      <div className='bg-gray-100 h-100 w-200'>
        {message.map(message=><div className='min-w-20 max-w-60 p-2 mt-1 mb-1 bg-blue-700 text-white'>
          {message}
          </div>)}
      </div>
      <input type='text' placeholder='message' onChange={(e)=>setSent(e.target.value)} className='bg-gray-300 h-13 w-200'></input>
      <br/>
      <button onClick={forward}  className='bg-blue-600 text-white w-200 h-12'>Send message</button>
    </div>
  </div>
}

export default App
