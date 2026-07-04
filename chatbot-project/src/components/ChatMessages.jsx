import { useEffect,useRef}from 'react';
import { ChatMessage } from "./ChatMessage";

 export  function ChatMessages({
      chatMessages}){
      const chatMessageRef = useRef(null);
      useEffect(()=>{
        const conatinerElem = chatMessageRef.current;
        if(conatinerElem){
          conatinerElem.scrollTop = conatinerElem.scrollHeight;
        }
      },[chatMessages]);

        return(
          <div 
           className="chat-messages-container"
           ref={chatMessageRef}>
        {chatMessages.map((chatMessage) => {
          return(
            <ChatMessage
            message={chatMessage.message}
            sender = {chatMessage.sender}
            key = {chatMessage.id}
            />
         );  
        })}
        </div>
      );
    }
    export default ChatMessages;