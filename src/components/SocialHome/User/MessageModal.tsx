import { useState, useEffect, useRef } from 'react';
import { FiLock } from 'react-icons/fi';
import dayjs from 'dayjs';

interface MessageModalProps {
  onClose: () => void;
  userName: string;
  isPrivate: boolean;
  isFollowing: boolean;
}

interface Message {
  id: number;
  sender: 'me' | 'them';
  text: string;
  timestamp: string;
  date: string;
}

// Mock Data
const mockMessages: Message[] = [
  {
    id: 1,
    sender: 'them',
    text: 'Hey there!',
    timestamp: '10:30 AM',
    date: '2025-02-03',
  },
  {
    id: 2,
    sender: 'me',
    text: 'Hi! How are you?',
    timestamp: '10:31 AM',
    date: '2025-02-03',
  },
  {
    id: 3,
    sender: 'them',
    text: "I'm doing great, thanks!",
    timestamp: '10:32 AM',
    date: '2025-02-03',
  },
  {
    id: 4,
    sender: 'me',
    text: 'Did you watch the match?',
    timestamp: '07:15 PM',
    date: '2025-02-04',
  },
];

const MessageModal: React.FC<MessageModalProps> = ({
  onClose,
  userName,
  isPrivate,
  isFollowing,
}) => {
  const [messages, setMessages] = useState<Message[]>(mockMessages);
  const [message, setMessage] = useState('');
  const chatContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Scroll to the bottom of the chat container when a new message is added
    chatContainerRef.current?.scrollTo(
      0,
      chatContainerRef.current.scrollHeight
    );
  }, [messages]);

  const handleSend = () => {
    if (message.trim()) {
      const now = new Date();
      const newMessage: Message = {
        id: messages.length + 1,
        sender: 'me',
        text: message,
        timestamp: dayjs(now).format('hh:mm A'),
        date: dayjs(now).format('YYYY-MM-DD'),
      };
      setMessages([...messages, newMessage]);
      setMessage('');
    }
  };

  // Group messages by date
  const groupedMessages = messages.reduce(
    (acc, msg) => {
      if (!acc[msg.date]) acc[msg.date] = [];
      acc[msg.date].push(msg);
      return acc;
    },
    {} as Record<string, Message[]>
  );

  // Format date to display
  const formatDate = (date: string) => {
    const today = dayjs().format('DD-MM-YYYY');
    const yesterday = dayjs().subtract(1, 'day').format('DD-MM-YYYY');

    if (date === today) return 'Today';
    if (date === yesterday) return 'Yesterday';
    return dayjs(date).format('DD-MM-YYYY');
  };

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
      onClick={onClose}
    >
      <div
        className="bg-white w-[400px] h-[500px] rounded-lg flex flex-col shadow-lg"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-4 border-b border-gray-300 flex items-center justify-between">
          <h2 className="text-lg font-bold text-black">Chat with {userName}</h2>
          <button onClick={onClose} className="text-gray-500 text-xl">
            ✕
          </button>
        </div>

        {/* Private & Unfollow */}
        {isPrivate && !isFollowing ? (
          <div className="flex flex-col items-center justify-center flex-grow">
            <div className="w-24 h-24 flex items-center justify-center rounded-full border-4 border-black">
              <FiLock className="w-12 h-12 text-black" />
            </div>
            <p className="text-center text-black text-lg py-3">
              Private account <br /> Request to follow to send a message.
            </p>
          </div>
        ) : (
          <>
            {/* Chat Messages */}
            <div
              ref={chatContainerRef}
              className="flex-1 p-4 overflow-y-auto space-y-4"
            >
              {Object.entries(groupedMessages).map(([date, msgs]) => (
                <div key={date}>
                  {/* Date header */}
                  <div className="text-center text-gray-500 text-sm my-2">
                    {formatDate(date)}
                  </div>

                  {/* Group by times */}
                  {Object.values(
                    msgs.reduce((acc: Record<string, Message[]>, msg) => {
                      if (!acc[msg.timestamp]) acc[msg.timestamp] = [];
                      acc[msg.timestamp].push(msg);
                      return acc;
                    }, {})
                  ).map((group) => (
                    <div key={group[0].timestamp}>
                      {group.map((msg, index) => (
                        <div
                          key={msg.id}
                          className={`flex flex-col ${msg.sender === 'me' ? 'items-end' : 'items-start'}`}
                        >
                          {/* Message Box */}
                          <div
                            className={`relative px-4 py-2 rounded-lg text-white text-sm ${
                              msg.sender === 'me'
                                ? 'bg-purpleKulaa text-white max-w-[70%] mt-[2px]'
                                : 'bg-gray-300 text-black max-w-[70%] mt-[2px]'
                            }`}
                          >
                            <p>{msg.text}</p>
                          </div>

                          {/* Time Stamp */}
                          {index === group.length - 1 && (
                            <span
                              className={`text-xs text-gray-500 mt-1 ${msg.sender === 'me' ? 'self-end' : 'self-start'}`}
                            >
                              {msg.timestamp}
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              ))}
            </div>

            {/* Input Box */}
            <div className="p-4 border-t border-gray-300 flex items-center">
              <input
                type="text"
                className="flex-1 border rounded-md p-2 text-black outline-none"
                placeholder="Type a message..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()} // Use Enter key to send message
              />
              <button
                onClick={handleSend}
                className="ml-2 px-4 py-2 bg-purpleKulaa text-white rounded-md"
              >
                Send
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default MessageModal;
