import "./index.css";
import img from "./Images/chatbot.png";
import img2 from "./Images/chaticon.png";

function ChatMessages({ message, sender }) {
  return (
    <div style={{ margin: "10px", padding: "5px" }}>
      {sender === "robot" && (
        <img
          src={img}
          alt="images"
          width={50}
          height={50}
          style={{ borderRadius: "50%" }}
        />
      )}
      {message}
      {sender === "user" && (
        <img
          src={img2}
          alt="images"
          width={50}
          height={50}
          style={{ borderRadius: "50%" }}
        />
      )}
    </div>
  );
}

export default ChatMessages;
