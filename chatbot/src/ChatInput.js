import React, { useEffect, useState } from "react";
import ChatMessages from "./ChatMessages";

function ChatInput({ chatMessages, setChatMessages }) {
  const [inputText, setInputText] = useState("");

  const sendMessage = () => {
    const newChatMessages = [
      ...chatMessages,
      {
        message: inputText,
        sender: "user",
      },
    ];
    setChatMessages(newChatMessages);

    const response = window.Chatbot.getResponse(inputText);

    setChatMessages([
      ...newChatMessages,
      {
        message: response,
        sender: "robot",
      },
    ]);

    setInputText("");
  };

  const clickHandler = (e) => {
    setInputText(e.target.value);
  };

  return (
    <div
      style={{
        border: "solid black",
        padding: "20px",
        margin: "20px",
        borderRadius: "5px",
        backgroundColor: "#eae4d5",
        fontSize: "20px",
      }}
    >
      <div>
        <input
          style={{
            margin: "5px",
            borderRadius: "5px",
            padding: "5px",
            fontSize: "15px",
          }}
          type="text"
          onChange={clickHandler}
          value={inputText}
        />
        <button
          style={{ margin: "5px", borderRadius: "5px", padding: "5px" }}
          value={chatMessages}
          onClick={sendMessage}
        >
          send
        </button>
      </div>
      {chatMessages.map((chatMessage) => {
        return (
          <ChatMessages
            message={chatMessage.message}
            sender={chatMessage.sender}
            key={crypto.randomUUID()}
          />
        );
      })}
    </div>
  );
}

export default ChatInput;
