import "./index.css";

import ChatInput from "./ChatInput";
import { useState } from "react";

function App() {
  const [chatMessages, setChatMessages] = useState([
    {
      message: "Hello, This is user.",
      sender: "user",
    },
    {
      message: "This is Robot, you can ask me anything.",
      sender: "robot",
    },
  ]);

  return (
    <div className="App">
      <ChatInput
        chatMessages={chatMessages}
        setChatMessages={setChatMessages}
      ></ChatInput>
    </div>
  );
}

export default App;
