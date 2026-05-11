import { useState, useRef, useEffect } from 'react';
import { sendChat } from '../../services/api';

const QUICK = ['What needs immediate attention?', 'What fails most often?', 'How much is this costing?'];

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'bot', text: "Hi! I'm your AI equipment assistant. Ask me anything about your failures data 🤖" }
  ]);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const [history, setHistory] = useState([]);
  const bottomRef = useRef(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  const send = async (text) => {
    if (!text.trim()) return;
    const msg = text.trim();
    setMessages(prev => [...prev, { role: 'user', text: msg }]);
    setInput('');
    setSending(true);

    try {
      const { data } = await sendChat(msg, history);
      const reply = data.success ? data.reply : (data.error || 'Sorry, something went wrong.');
      setMessages(prev => [...prev, { role: 'bot', text: reply }]);
      setHistory(prev => [...prev, { role: 'user', content: msg }, { role: 'assistant', content: reply }]);
    } catch (err) {
      console.error(err);
      setMessages(prev => [...prev, { role: 'bot', text: '⚠️ Connection error. Is the backend running?' }]);
    }
    setSending(false);
  };

  return (
    <>
      <button className="chatbot-fab" onClick={() => setOpen(!open)}>💬</button>
      {open && (
        <div className="chatbot-container active">
          <div className="chatbot-header">
            <h3>🤖 AI Assistant</h3>
            <button className="chatbot-close" onClick={() => setOpen(false)}>✕</button>
          </div>
          <div className="chatbot-messages">
            {messages.map((m, i) => (
              <div key={i} className={`chat-message ${m.role === 'user' ? 'user' : 'bot'}`}>
                <div className="chat-avatar">{m.role === 'user' ? '👤' : '🤖'}</div>
                <div className="chat-bubble" dangerouslySetInnerHTML={{
                  __html: m.text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br/>')
                }} />
              </div>
            ))}
            {sending && (
              <div className="chat-message bot">
                <div className="chat-avatar">🤖</div>
                <div className="chat-bubble"><div className="chat-typing"><div className="typing-dot" /><div className="typing-dot" /><div className="typing-dot" /></div></div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>
          <div className="chatbot-input-container">
            <div className="quick-questions">
              {QUICK.map((q, i) => <button key={i} className="quick-question-btn" onClick={() => send(q)}>{q}</button>)}
            </div>
            <div className="chatbot-input-wrapper" style={{ marginTop: 8 }}>
              <input
                className="chatbot-input"
                placeholder="Ask about your equipment..."
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && send(input)}
                disabled={sending}
              />
              <button className="chatbot-send" onClick={() => send(input)} disabled={sending || !input.trim()}>➤</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
