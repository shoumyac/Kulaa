interface ContentProps {
  content: string;
  onChange: (content: string) => void;
}

const Content: React.FC<ContentProps> = ({ content, onChange }) => {
  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    onChange(e.target.value);
  };

  return (
    <div className="mb-1">
      <label
        htmlFor="content"
        className="block text-gray-700 font-semibold mb-2"
      >
        Your Restaurant Review
      </label>
      <textarea
        id="content"
        value={content}
        onChange={handleInputChange}
        rows={6}
        className="w-full p-3 h-56 border border-gray-400 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
        placeholder="Tell us about your experience at the restaurant (optional)"
      />
    </div>
  );
};

export default Content;
