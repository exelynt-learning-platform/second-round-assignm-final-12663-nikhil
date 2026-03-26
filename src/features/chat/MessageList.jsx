import { useEffect, useRef } from 'react';

export default function MessageList({ messages }) {
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50 flex flex-col">
      {messages.length === 0 ? (
        <div className="m-auto text-gray-500 text-center">
          <p className="text-lg font-semibold mb-2">Welcome to AI Chatbox</p>
          <p className="text-sm">Start typing a message to begin the conversation.</p>
        </div>
      ) : (
        messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex flex-col max-w-[80%] ${
              msg.role === 'user' ? 'self-start items-start' : 'self-end items-end'
            }`}
            data-testid="message"
          >
            <div
              className={`px-4 py-2 rounded-2xl ${
                msg.role === 'user'
                  ? 'bg-blue-100 text-blue-900 rounded-bl-sm'
                  : 'bg-gray-800 text-gray-100 rounded-br-sm'
              }`}
            >
              <p className="whitespace-pre-wrap text-sm">{msg.content}</p>
            </div>
            <span className="text-xs text-gray-400 mt-1 mx-1">
              {msg.role === 'user' ? 'You' : 'AI Assistant'}
            </span>
          </div>
        ))
      )}
      <div ref={messagesEndRef} />
    </div>
  );
}
