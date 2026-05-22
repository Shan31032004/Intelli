
// components/ChatMessage.jsx
export default function ChatMessage({ role, text }) {
  return (
    <div className={`flex ${role === "user" ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[80%] rounded-2xl px-5 py-4 text-[15px] leading-7 ${
          role === "user"
            ? "bg-[#2f2f2f] text-white"
            : "bg-transparent text-gray-200"
        }`}
      >
        {text}
      </div>
    </div>
  );
}

