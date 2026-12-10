import React, { useRef } from 'react'

function Chat({ chat, loading }) {
  const chatEndRef = useRef(null)

  // Auto-scroll to bottom when chat changes
  React.useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [chat])

  return (
    <div className="chat" role="log" aria-live="polite">
      {chat.map((message, index) => (
        <div key={index} className="chat-message">
          {message}
        </div>
      ))}
      {loading && (
        <div className="chat-message loading">
          <span className="spinner"></span>
        </div>
      )}
      <div ref={chatEndRef} />
    </div>
  )
}

export default Chat
