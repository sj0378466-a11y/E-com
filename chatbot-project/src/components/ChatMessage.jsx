
import  RobotImg from '../assets/robot.png';
import  UserImg from '../assets/user.png';

export function ChatMessage({message,sender}) 
    {
           // const message = props.message;
          //const sender = props.sender;
           /* if (sender === 'robot') {
                return(
                <div>
                <img src="robot.png"  width = '50px' />
            {message}
            
            </div>
        );
                
        }*/

        return (
            <div   className={sender === 'user' ? 'chat-message-user' : 'chat-message-robot'}>
            {sender === 'robot' &&
             (<img src = {RobotImg} className="chat-message-profile"  />)} 
             <div className="chat-message-text">{message}
              </div>  
            
            {sender === 'user' && 
            (<img src={UserImg}  className="chat-message-profile" />)}
            </div>
        );
    }