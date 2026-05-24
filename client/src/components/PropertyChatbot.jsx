import { useState } from 'react';
import { FiSend } from 'react-icons/fi';
import { propertyChat } from '../services/api';
import toast from 'react-hot-toast';

const PropertyChatbot = ({ propertyId }) => {
  const [messages, setMessages] = useState([
    { role: 'assistant', text: 'Ask me anything about this property!' },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMsg = input.trim();
    setInput('');
    setMessages((prev) => [...prev, { role: 'user', text: userMsg }]);
    setLoading(true);

    try {
      const { data } = await propertyChat(propertyId, userMsg);
      setMessages((prev) => [...prev, { role: 'assistant', text: data.reply }]);
    } catch {
      toast.error('Failed to get response');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-xl border border-gray-100 p-4">
      <h3 className="font-semibold text-gray-900 mb-3">Property AI Assistant</h3>
      <div className="space-y-2 max-h-48 overflow-y-auto mb-3">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`text-sm px-3 py-2 rounded-lg ${
              msg.role === 'user' ? 'bg-primary-50 text-primary-800 ml-8' : 'bg-gray-50 text-gray-700 mr-8'
            }`}
          >
            {msg.text}
          </div>
        ))}
        {loading && <p className="text-xs text-gray-400 animate-pulse">Thinking...</p>}
      </div>
      <form onSubmit={sendMessage} className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Is parking available?"
          className="flex-1 border border-gray-200 rounded-lg px-3 py-2 text-sm"
        />
        <button type="submit" disabled={loading} className="bg-primary-600 text-white p-2 rounded-lg">
          <FiSend size={16} />
        </button>
      </form>
    </div>
  );
};

export default PropertyChatbot;


